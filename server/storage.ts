import { db } from "./db";
import {
  requests,
  services,
  type Request,
  type InsertRequest,
  type UpdateRequest,
  type Service,
  type InsertService,
} from "@shared/schema";
import { eq, ilike, or, and } from "drizzle-orm";

export interface IStorage {
  // Requests
  getRequests(filters?: {
    category?: string;
    status?: string;
    search?: string;
  }): Promise<Request[]>;
  getRequest(id: number): Promise<Request | undefined>;
  createRequest(req: InsertRequest): Promise<Request>;
  updateRequest(id: number, updates: UpdateRequest): Promise<Request>;
  // Services
  getServices(filters?: { category?: string; search?: string }): Promise<Service[]>;
  getService(id: number): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
}

export class DatabaseStorage implements IStorage {
  async getRequests(filters?: {
    category?: string;
    status?: string;
    search?: string;
  }): Promise<Request[]> {
    let query = db.select().from(requests);
    const conditions = [];

    if (filters?.category) {
      conditions.push(eq(requests.category, filters.category as any));
    }
    if (filters?.status) {
      conditions.push(eq(requests.status, filters.status as any));
    }
    if (filters?.search) {
      const term = `%${filters.search}%`;
      conditions.push(
        or(
          ilike(requests.fullName, term),
          ilike(requests.phone, term),
          ilike(requests.description, term),
        )
      );
    }

    if (conditions.length > 0) {
      return await db
        .select()
        .from(requests)
        .where(and(...conditions))
        .orderBy(requests.createdAt);
    }

    return await db.select().from(requests).orderBy(requests.createdAt);
  }

  async getRequest(id: number): Promise<Request | undefined> {
    const [req] = await db.select().from(requests).where(eq(requests.id, id));
    return req;
  }

  async createRequest(req: InsertRequest): Promise<Request> {
    const [created] = await db.insert(requests).values(req).returning();
    return created;
  }

  async updateRequest(id: number, updates: UpdateRequest): Promise<Request> {
    const [updated] = await db
      .update(requests)
      .set(updates)
      .where(eq(requests.id, id))
      .returning();
    return updated;
  }

  async getServices(filters?: {
    category?: string;
    search?: string;
  }): Promise<Service[]> {
    if (!filters || (!filters.category && !filters.search)) {
      return await db.select().from(services);
    }

    const conditions = [];

    if (filters.category) {
      conditions.push(eq(services.category, filters.category as any));
    }
    if (filters.search) {
      const term = `%${filters.search}%`;
      conditions.push(
        or(
          ilike(services.name, term),
          ilike(services.description, term),
        )
      );
    }

    return await db
      .select()
      .from(services)
      .where(and(...conditions));
  }

  async getService(id: number): Promise<Service | undefined> {
    const [svc] = await db.select().from(services).where(eq(services.id, id));
    return svc;
  }

  async createService(service: InsertService): Promise<Service> {
    const [created] = await db.insert(services).values(service).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
