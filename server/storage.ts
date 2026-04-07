import { db } from "./db";
import {
  requests,
  services,
  businessSubmissions,
  surveyResponses,
  bugReports,
  crimeReports,
  events,
  eventReminders,
  dealSubscribers,
  type Request,
  type InsertRequest,
  type UpdateRequest,
  type Service,
  type InsertService,
  type BusinessSubmission,
  type InsertBusinessSubmission,
  type UpdateBusinessSubmission,
  type SurveyResponse,
  type BugReport,
  type InsertBugReport,
  type CrimeReport,
  type InsertCrimeReport,
  type Job,
  type InsertJob,
  jobs,
  type JobSeeker,
  type InsertJobSeeker,
  jobSeekers,
  type Event,
  type InsertEvent,
  type EventReminder,
  type InsertEventReminder,
  type DealSubscriber,
  type InsertDealSubscriber,
  type UpdateDealSubscriber,
} from "@shared/schema";
import { eq, ilike, or, and, gte, lte, desc } from "drizzle-orm";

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
  // Business Submissions
  getBusinessSubmissions(status?: string): Promise<BusinessSubmission[]>;
  getApprovedBusinessSubmissions(): Promise<BusinessSubmission[]>;
  createBusinessSubmission(submission: InsertBusinessSubmission): Promise<BusinessSubmission>;
  updateBusinessSubmission(id: number, updates: UpdateBusinessSubmission): Promise<BusinessSubmission>;
  // Survey
  createSurveyResponse(answers: Record<string, unknown>): Promise<{ id: number; responseNumber: number }>;
  getSurveyResults(): Promise<{ totalResponses: number; results: Record<string, Record<string, number>> }>;
  // Bug Reports
  createBugReport(report: InsertBugReport): Promise<BugReport>;
  getBugLeaderboard(): Promise<Array<{ name: string; email?: string; points: number; count: number }>>;
  // Events
  getEvents(filters?: { startDate?: string; endDate?: string; calendar?: string }): Promise<Event[]>;
  getEvent(id: number): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  // Event Reminders
  createEventReminder(reminder: InsertEventReminder): Promise<EventReminder>;
  // Crime Reports
  createCrimeReport(report: InsertCrimeReport): Promise<CrimeReport>;
  getCrimeReports(): Promise<CrimeReport[]>;
  // Jobs
  getJobs(filters?: { type?: string; search?: string }): Promise<Job[]>;
  getJob(id: number): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  getJobByRssGuid(guid: string): Promise<Job | undefined>;
  createRssJob(job: { title: string; company: string; type: string; description: string; location: string; contactName: string; rssGuid: string; sourceUrl: string; createdAt: Date }): Promise<Job>;
  // Job Seekers
  getJobSeekers(filters?: { type?: string; search?: string }): Promise<JobSeeker[]>;
  createJobSeeker(seeker: InsertJobSeeker): Promise<JobSeeker>;
  // Deal Subscribers
  createDealSubscriber(sub: InsertDealSubscriber & { lookupToken: string }): Promise<DealSubscriber>;
  getDealSubscriberByToken(token: string): Promise<DealSubscriber | undefined>;
  getDealSubscriberByEmail(email: string): Promise<DealSubscriber | undefined>;
  getDealSubscriberByPhone(phone: string): Promise<DealSubscriber | undefined>;
  // Newsletter
  createNewsletterSubscriber(email: string): Promise<NewsletterSubscriber>;
  getNewsletterSubscriberByEmail(email: string): Promise<NewsletterSubscriber | undefined>;
  updateDealSubscriber(id: number, updates: UpdateDealSubscriber): Promise<DealSubscriber>;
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

  async getBusinessSubmissions(status?: string): Promise<BusinessSubmission[]> {
    if (status) {
      return await db
        .select()
        .from(businessSubmissions)
        .where(eq(businessSubmissions.status, status as any))
        .orderBy(businessSubmissions.createdAt);
    }
    return await db.select().from(businessSubmissions).orderBy(businessSubmissions.createdAt);
  }

  async getApprovedBusinessSubmissions(): Promise<BusinessSubmission[]> {
    return await db
      .select()
      .from(businessSubmissions)
      .where(eq(businessSubmissions.status, "approved"))
      .orderBy(businessSubmissions.businessName);
  }

  async createBusinessSubmission(submission: InsertBusinessSubmission): Promise<BusinessSubmission> {
    const [created] = await db.insert(businessSubmissions).values(submission).returning();
    return created;
  }

  async updateBusinessSubmission(id: number, updates: UpdateBusinessSubmission): Promise<BusinessSubmission> {
    const [updated] = await db
      .update(businessSubmissions)
      .set(updates)
      .where(eq(businessSubmissions.id, id))
      .returning();
    return updated;
  }

  async createSurveyResponse(answers: Record<string, unknown>): Promise<{ id: number; responseNumber: number }> {
    const [created] = await db.insert(surveyResponses).values({ answers }).returning();
    const all = await db.select().from(surveyResponses);
    return { id: created.id, responseNumber: all.length };
  }

  async getSurveyResults(): Promise<{ totalResponses: number; results: Record<string, Record<string, number>> }> {
    const all = await db.select().from(surveyResponses);
    const totals: Record<string, Record<string, number>> = {
      needs_more: {},
      restaurant_type: {},
      downtown_motivation: {},
    };
    for (const row of all) {
      const a = row.answers as Record<string, unknown>;
      // needs_more is an array
      if (Array.isArray(a.needs_more)) {
        for (const v of a.needs_more as string[]) {
          totals.needs_more[v] = (totals.needs_more[v] || 0) + 1;
        }
      }
      if (typeof a.restaurant_type === "string" && a.restaurant_type) {
        totals.restaurant_type[a.restaurant_type] = (totals.restaurant_type[a.restaurant_type] || 0) + 1;
      }
      if (typeof a.downtown_motivation === "string" && a.downtown_motivation) {
        totals.downtown_motivation[a.downtown_motivation] = (totals.downtown_motivation[a.downtown_motivation] || 0) + 1;
      }
    }
    return { totalResponses: all.length, results: totals };
  }

  async createBugReport(report: InsertBugReport): Promise<BugReport> {
    const points = report.severity === "critical" ? 25 : report.severity === "medium" ? 15 : 10;
    const [created] = await db.insert(bugReports).values({ ...report, points }).returning();
    return created;
  }

  async getBugLeaderboard(): Promise<Array<{ name: string; email?: string; points: number; count: number }>> {
    const all = await db.select().from(bugReports);
    const grouped: Record<string, { name: string; email?: string; points: number; count: number }> = {};
    for (const bug of all) {
      const key = bug.reporterEmail || `anonymous_${bug.reporterName || "user"}`;
      if (!grouped[key]) {
        grouped[key] = {
          name: bug.reporterName || "Anonymous Bug Hunter",
          email: bug.reporterEmail,
          points: 0,
          count: 0,
        };
      }
      grouped[key].points += bug.points || 10;
      grouped[key].count += 1;
    }
    return Object.values(grouped).sort((a, b) => b.points - a.points);
  }
  async getEvents(filters?: { startDate?: string; endDate?: string; calendar?: string }): Promise<Event[]> {
    if (!filters || (!filters.startDate && !filters.endDate && !filters.calendar)) {
      return await db.select().from(events).orderBy(events.date);
    }
    const conditions = [];
    if (filters.startDate) {
      conditions.push(gte(events.date, filters.startDate));
    }
    if (filters.endDate) {
      conditions.push(lte(events.date, filters.endDate));
    }
    if (filters.calendar) {
      conditions.push(eq(events.calendar, filters.calendar));
    }
    return await db
      .select()
      .from(events)
      .where(and(...conditions))
      .orderBy(events.date);
  }

  async getEvent(id: number): Promise<Event | undefined> {
    const [evt] = await db.select().from(events).where(eq(events.id, id));
    return evt;
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [created] = await db.insert(events).values(event).returning();
    return created;
  }

  async createEventReminder(reminder: InsertEventReminder): Promise<EventReminder> {
    const [created] = await db.insert(eventReminders).values(reminder).returning();
    return created;
  }

  async createCrimeReport(report: InsertCrimeReport): Promise<CrimeReport> {
    const [created] = await db.insert(crimeReports).values(report).returning();
    return created;
  }

  async getCrimeReports(): Promise<CrimeReport[]> {
    return db.select().from(crimeReports).orderBy(crimeReports.createdAt);
  }

  async getJobs(filters?: { type?: string; search?: string }): Promise<Job[]> {
    let query = db.select().from(jobs);
    const conditions = [];
    conditions.push(eq(jobs.status, "active"));
    if (filters?.type) {
      conditions.push(eq(jobs.type, filters.type));
    }
    if (filters?.search) {
      const term = `%${filters.search}%`;
      conditions.push(
        or(
          ilike(jobs.title, term),
          ilike(jobs.company, term),
          ilike(jobs.description, term),
        )!
      );
    }
    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }
    return query.orderBy(desc(jobs.createdAt));
  }

  async getJob(id: number): Promise<Job | undefined> {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    return job;
  }

  async createJob(job: InsertJob): Promise<Job> {
    const [created] = await db.insert(jobs).values(job).returning();
    return created;
  }

  async getJobByRssGuid(guid: string): Promise<Job | undefined> {
    const [job] = await db.select().from(jobs).where(eq(jobs.rssGuid, guid));
    return job;
  }

  async createRssJob(job: { title: string; company: string; type: string; description: string; location: string; contactName: string; rssGuid: string; sourceUrl: string; createdAt: Date }): Promise<Job> {
    const [created] = await db.insert(jobs).values(job).returning();
    return created;
  }

  async getJobSeekers(filters?: { type?: string; search?: string }): Promise<JobSeeker[]> {
    let query = db.select().from(jobSeekers);
    const conditions = [];
    conditions.push(eq(jobSeekers.status, "active"));
    if (filters?.search) {
      const term = `%${filters.search}%`;
      conditions.push(
        or(
          ilike(jobSeekers.name, term),
          ilike(jobSeekers.about, term),
          ilike(jobSeekers.skills, term),
        )!
      );
    }
    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }
    return query.orderBy(jobSeekers.createdAt);
  }

  async createJobSeeker(seeker: InsertJobSeeker): Promise<JobSeeker> {
    const [created] = await db.insert(jobSeekers).values(seeker).returning();
    return created;
  }

  async createDealSubscriber(sub: InsertDealSubscriber & { lookupToken: string }): Promise<DealSubscriber> {
    const [created] = await db.insert(dealSubscribers).values({
      name: sub.name,
      email: sub.email || null,
      phone: sub.phone || null,
      preferredContact: sub.preferredContact,
      categories: sub.categories,
      lookupToken: sub.lookupToken,
    }).returning();
    return created;
  }

  async getDealSubscriberByToken(token: string): Promise<DealSubscriber | undefined> {
    const [sub] = await db.select().from(dealSubscribers).where(eq(dealSubscribers.lookupToken, token));
    return sub;
  }

  async getDealSubscriberByEmail(email: string): Promise<DealSubscriber | undefined> {
    const [sub] = await db.select().from(dealSubscribers).where(eq(dealSubscribers.email, email));
    return sub;
  }

  async getDealSubscriberByPhone(phone: string): Promise<DealSubscriber | undefined> {
    const [sub] = await db.select().from(dealSubscribers).where(eq(dealSubscribers.phone, phone));
    return sub;
  }

  async createNewsletterSubscriber(email: string): Promise<NewsletterSubscriber> {
    const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const [sub] = await db.insert(newsletterSubscribers).values({ email, unsubscribeToken: token }).returning();
    return sub;
  }

  async getNewsletterSubscriberByEmail(email: string): Promise<NewsletterSubscriber | undefined> {
    const [sub] = await db.select().from(newsletterSubscribers).where(eq(newsletterSubscribers.email, email));
    return sub;
  }

  async updateDealSubscriber(id: number, updates: UpdateDealSubscriber): Promise<DealSubscriber> {
    const updateValues: Record<string, unknown> = {};
    if (updates.categories !== undefined) updateValues.categories = updates.categories;
    if (updates.active !== undefined) updateValues.active = updates.active;
    if (updates.preferredContact !== undefined) updateValues.preferredContact = updates.preferredContact;
    if (updates.email !== undefined) updateValues.email = updates.email || null;
    if (updates.phone !== undefined) updateValues.phone = updates.phone || null;
    const [updated] = await db.update(dealSubscribers).set(updateValues).where(eq(dealSubscribers.id, id)).returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
