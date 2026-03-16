import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { BusinessSubmission } from "@shared/schema";

export function useBusinessSubmissions(status?: string) {
  return useQuery<BusinessSubmission[]>({
    queryKey: ["/api/business-submissions", status],
    queryFn: async () => {
      const url = status
        ? `/api/business-submissions?status=${status}`
        : "/api/business-submissions";
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch submissions");
      return res.json();
    },
  });
}

export function useApprovedSubmissions() {
  return useQuery<BusinessSubmission[]>({
    queryKey: ["/api/business-submissions/approved"],
  });
}

export function useSubmitBusiness() {
  return useMutation({
    mutationFn: (data: any) =>
      apiRequest("POST", "/api/business-submissions", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/business-submissions"] });
    },
  });
}

export function useUpdateSubmission() {
  return useMutation({
    mutationFn: ({ id, ...updates }: { id: number; [key: string]: any }) =>
      apiRequest("PATCH", `/api/business-submissions/${id}`, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/business-submissions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/business-submissions/approved"] });
    },
  });
}
