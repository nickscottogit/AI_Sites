import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type CreateRequestInput, type UpdateRequestInput, type Request } from "@shared/routes";
import { z } from "zod";

export function useRequests(filters?: { category?: string; status?: string; search?: string }) {
  return useQuery({
    queryKey: [api.requests.list.path, filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters?.category && filters.category !== 'all') params.append("category", filters.category);
      if (filters?.status && filters.status !== 'all') params.append("status", filters.status);
      if (filters?.search) params.append("search", filters.search);
      
      const url = `${api.requests.list.path}${params.toString() ? `?${params.toString()}` : ''}`;
      
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 401) throw new Error("Unauthorized");
      if (!res.ok) throw new Error("Failed to fetch requests");
      return (await res.json()) as Request[];
    },
  });
}

export function useCreateRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateRequestInput) => {
      const validated = api.requests.create.input.parse(data);
      const res = await fetch(api.requests.create.path, {
        method: api.requests.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.requests.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to submit request");
      }
      return (await res.json()) as Request;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.requests.list.path] });
    },
  });
}

export function useUpdateRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & UpdateRequestInput) => {
      const validated = api.requests.update.input.parse(updates);
      const url = buildUrl(api.requests.update.path, { id });
      
      const res = await fetch(url, {
        method: api.requests.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 401) throw new Error("Unauthorized");
        if (res.status === 404) throw new Error("Request not found");
        throw new Error("Failed to update request");
      }
      return (await res.json()) as Request;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.requests.list.path] });
    },
  });
}

export function useStatusLookup() {
  return useMutation({
    mutationFn: async (data: { name: string; phone: string }) => {
      // This endpoint is inferred as a necessary public operation for the status tracker
      // If it fails at runtime, it means the backend hasn't implemented it yet.
      const res = await fetch("/api/requests/status-lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.status === 404) throw new Error("No record found");
      if (!res.ok) throw new Error("Failed to lookup status");
      return (await res.json()) as Request[];
    },
  });
}
