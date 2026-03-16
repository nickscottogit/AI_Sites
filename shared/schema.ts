import { pgTable, text, serial, integer, boolean, timestamp, pgEnum, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const categoryEnum = pgEnum("category", [
  "bills-payments",
  "permits-forms",
  "report-issue",
  "senior-services",
  "food-basic-help",
]);

export const requestStatusEnum = pgEnum("request_status", [
  "new",
  "in-review",
  "referred",
  "waiting",
  "closed",
]);

export const urgencyEnum = pgEnum("urgency", ["low", "medium", "high"]);

export const preferredContactEnum = pgEnum("preferred_contact", [
  "email",
  "phone",
  "either",
]);

export const submissionStatusEnum = pgEnum("submission_status", [
  "pending",
  "approved",
  "rejected",
]);

// === TABLES ===

export const requests = pgTable("requests", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  streetNeighborhood: text("street_neighborhood"),
  category: categoryEnum("category").notNull(),
  description: text("description").notNull(),
  preferredContact: preferredContactEnum("preferred_contact").notNull(),
  wantsCallback: boolean("wants_callback").default(false),
  urgencyLevel: urgencyEnum("urgency_level").notNull(),
  consentGiven: boolean("consent_given").default(false),
  status: requestStatusEnum("status").default("new"),
  assignedTo: text("assigned_to"),
  internalNotes: text("internal_notes"),
  followUpDate: text("follow_up_date"),
  referralDestination: text("referral_destination"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: categoryEnum("category").notNull(),
  description: text("description").notNull(),
  whoItIsFor: text("who_it_is_for").notNull(),
  whatYouNeed: text("what_you_need"),
  officialLink: text("official_link"),
  phone: text("phone"),
  email: text("email"),
  notes: text("notes"),
  tags: text("tags").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const businessSubmissions = pgTable("business_submissions", {
  id: serial("id").primaryKey(),
  businessName: text("business_name").notNull(),
  topicId: text("topic_id").notNull(),
  subcategoryId: text("subcategory_id").notNull(),
  address: text("address"),
  phone: text("phone"),
  website: text("website"),
  description: text("description"),
  contactName: text("contact_name").notNull(),
  contactEmail: text("contact_email").notNull(),
  status: submissionStatusEnum("status").default("pending"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const surveyResponses = pgTable("survey_responses", {
  id: serial("id").primaryKey(),
  answers: jsonb("answers").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

export const bugReports = pgTable("bug_reports", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  severity: text("severity").notNull(), // "low", "medium", "critical"
  pageUrl: text("page_url"),
  reporterEmail: text("reporter_email"),
  reporterName: text("reporter_name"),
  points: serial("points"),
  status: text("status").default("new"), // "new", "acknowledged", "fixed"
  createdAt: timestamp("created_at").defaultNow(),
});

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  date: text("date").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time"),
  location: text("location"),
  address: text("address"),
  calendar: text("calendar").notNull(),
  color: text("color").notNull(),
  link: text("link"),
  cost: text("cost"),
  organizer: text("organizer"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const eventReminders = pgTable("event_reminders", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").notNull(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  reminderType: text("reminder_type").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===

export const insertRequestSchema = createInsertSchema(requests).omit({
  id: true,
  status: true,
  assignedTo: true,
  internalNotes: true,
  followUpDate: true,
  referralDestination: true,
  createdAt: true,
});

export const updateRequestSchema = z.object({
  status: z.enum(["new", "in-review", "referred", "waiting", "closed"]).optional(),
  assignedTo: z.string().optional(),
  internalNotes: z.string().optional(),
  followUpDate: z.string().optional(),
  referralDestination: z.string().optional(),
});

export const insertServiceSchema = createInsertSchema(services).omit({
  id: true,
  createdAt: true,
});

export const insertBusinessSubmissionSchema = createInsertSchema(businessSubmissions).omit({
  id: true,
  status: true,
  adminNotes: true,
  createdAt: true,
});

export const updateBusinessSubmissionSchema = z.object({
  businessName: z.string().optional(),
  topicId: z.string().optional(),
  subcategoryId: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  website: z.string().optional(),
  description: z.string().optional(),
  status: z.enum(["pending", "approved", "rejected"]).optional(),
  adminNotes: z.string().optional(),
});

// === TYPES ===

export type Request = typeof requests.$inferSelect;
export type InsertRequest = z.infer<typeof insertRequestSchema>;
export type UpdateRequest = z.infer<typeof updateRequestSchema>;

export type Service = typeof services.$inferSelect;
export type InsertService = z.infer<typeof insertServiceSchema>;

export type BusinessSubmission = typeof businessSubmissions.$inferSelect;
export type InsertBusinessSubmission = z.infer<typeof insertBusinessSubmissionSchema>;
export type UpdateBusinessSubmission = z.infer<typeof updateBusinessSubmissionSchema>;

export type SurveyResponse = typeof surveyResponses.$inferSelect;

export const insertSurveyResponseSchema = z.object({
  needs_more: z.array(z.string()),
  restaurant_type: z.string(),
  downtown_motivation: z.string(),
  dream: z.string().optional(),
});

export const insertBugReportSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  severity: z.enum(["low", "medium", "critical"]),
  pageUrl: z.string().url().optional().or(z.literal("")),
  reporterEmail: z.string().email().optional().or(z.literal("")),
  reporterName: z.string().optional().or(z.literal("")),
});

export type BugReport = typeof bugReports.$inferSelect;
export type InsertBugReport = z.infer<typeof insertBugReportSchema>;

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  createdAt: true,
});

export const insertEventReminderSchema = z.object({
  eventId: z.number(),
  name: z.string().min(1, "Name is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  reminderType: z.enum(["email", "text"]),
}).refine(
  (data) => {
    if (data.reminderType === "email") return !!data.email;
    if (data.reminderType === "text") return !!data.phone;
    return false;
  },
  { message: "Please provide an email or phone number based on your reminder preference" }
);

export type Event = typeof events.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type EventReminder = typeof eventReminders.$inferSelect;
export type InsertEventReminder = z.infer<typeof insertEventReminderSchema>;

export const EVENT_CALENDARS = {
  "city-government": { label: "City Government", color: "#3B82F6" },
  "community": { label: "Community Events", color: "#10B981" },
  "library": { label: "Library Programs", color: "#8B5CF6" },
  "parks-rec": { label: "Parks & Recreation", color: "#F59E0B" },
  "health-safety": { label: "Health & Safety", color: "#EF4444" },
} as const;

export type EventCalendar = keyof typeof EVENT_CALENDARS;

export type Category =
  | "bills-payments"
  | "permits-forms"
  | "report-issue"
  | "senior-services"
  | "food-basic-help";

export type RequestStatus = "new" | "in-review" | "referred" | "waiting" | "closed";
export type SubmissionStatus = "pending" | "approved" | "rejected";

export const CATEGORY_LABELS: Record<Category, string> = {
  "bills-payments": "Bills & Payments",
  "permits-forms": "Permits & Forms",
  "report-issue": "Report a City Issue",
  "senior-services": "Senior Services",
  "food-basic-help": "Food & Basic Help",
};

export const STATUS_LABELS: Record<RequestStatus, string> = {
  "new": "New",
  "in-review": "In Review",
  "referred": "Referred",
  "waiting": "Waiting",
  "closed": "Closed",
};
