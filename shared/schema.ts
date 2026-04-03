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

export const crimeReports = pgTable("crime_reports", {
  id: serial("id").primaryKey(),
  reporterName: text("reporter_name"),
  reporterEmail: text("reporter_email"),
  reporterPhone: text("reporter_phone"),
  anonymous: boolean("anonymous").default(false),
  crimeType: text("crime_type").notNull(),
  description: text("description").notNull(),
  location: text("location"),
  dateOccurred: text("date_occurred"),
  timeOccurred: text("time_occurred"),
  suspectsDescription: text("suspects_description"),
  vehicleDescription: text("vehicle_description"),
  witnessInfo: text("witness_info"),
  evidenceNotes: text("evidence_notes"),
  status: text("status").default("submitted"),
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

export const dealSubscribers = pgTable("deal_subscribers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  preferredContact: text("preferred_contact").notNull(),
  categories: text("categories").array().notNull(),
  active: boolean("active").default(true),
  lookupToken: text("lookup_token").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  active: boolean("active").default(true),
  unsubscribeToken: text("unsubscribe_token").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  company: text("company").notNull(),
  type: text("type").notNull(),
  description: text("description").notNull(),
  location: text("location"),
  pay: text("pay"),
  contactName: text("contact_name").notNull(),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  requirements: text("requirements"),
  tags: text("tags").array(),
  status: text("status").default("active"),
  rssGuid: text("rss_guid"),
  sourceUrl: text("source_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const jobSeekers = pgTable("job_seekers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  jobTypes: text("job_types").array().notNull(),
  skills: text("skills"),
  experience: text("experience"),
  availability: text("availability"),
  preferredLocation: text("preferred_location"),
  desiredPay: text("desired_pay"),
  about: text("about").notNull(),
  status: text("status").default("active"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const JOB_TYPES = [
  "Full-Time",
  "Part-Time",
  "Contract",
  "Gig / One-Time",
  "Seasonal",
  "Internship",
  "Volunteer",
] as const;

export const DEAL_CATEGORIES = {
  "restaurants": { label: "Restaurants & Dining", emoji: "🍽️", desc: "Local restaurant specials, happy hours, and new menu items" },
  "shopping": { label: "Shopping & Retail", emoji: "🛍️", desc: "Sales, discounts, and new arrivals at local stores" },
  "groceries": { label: "Groceries & Markets", emoji: "🥬", desc: "Grocery deals, farmers market specials, and bulk buys" },
  "health": { label: "Health & Wellness", emoji: "💆", desc: "Gym deals, wellness offers, and health screenings" },
  "entertainment": { label: "Entertainment & Events", emoji: "🎭", desc: "Show tickets, event discounts, and local fun" },
  "home-services": { label: "Home Services", emoji: "🔧", desc: "Plumbing, electric, lawn care, and home repair deals" },
  "automotive": { label: "Automotive", emoji: "🚗", desc: "Oil changes, tire deals, and auto repair specials" },
  "beauty": { label: "Beauty & Personal Care", emoji: "💇", desc: "Salon specials, spa deals, and personal care discounts" },
} as const;

export type DealCategory = keyof typeof DEAL_CATEGORIES;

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

export const insertDealSubscriberSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  preferredContact: z.enum(["email", "text"]),
  categories: z.array(z.string()).min(1, "Select at least one deal category"),
}).refine(
  (data) => {
    if (data.preferredContact === "email") return !!data.email;
    if (data.preferredContact === "text") return !!data.phone;
    return false;
  },
  { message: "Please provide an email or phone number based on your contact preference" }
);

export const updateDealSubscriberSchema = z.object({
  categories: z.array(z.string()).optional(),
  active: z.boolean().optional(),
  preferredContact: z.enum(["email", "text"]).optional(),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
});

// === TYPES ===

export type DealSubscriber = typeof dealSubscribers.$inferSelect;
export type InsertDealSubscriber = z.infer<typeof insertDealSubscriberSchema>;
export type UpdateDealSubscriber = z.infer<typeof updateDealSubscriberSchema>;

export const insertNewsletterSubscriberSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = z.infer<typeof insertNewsletterSubscriberSchema>;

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

export const CRIME_TYPES = [
  "Theft / Larceny",
  "Burglary / Break-in",
  "Vandalism / Property Damage",
  "Assault",
  "Fraud / Scam",
  "Drug Activity",
  "Harassment / Threats",
  "Vehicle Theft / Break-in",
  "Trespassing",
  "Suspicious Activity",
  "Other",
] as const;

export const insertCrimeReportSchema = z.object({
  reporterName: z.string().optional().or(z.literal("")),
  reporterEmail: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  reporterPhone: z.string().optional().or(z.literal("")),
  anonymous: z.boolean().default(false),
  crimeType: z.string().min(1, "Please select a crime type"),
  description: z.string().min(20, "Please provide at least 20 characters describing what happened"),
  location: z.string().optional().or(z.literal("")),
  dateOccurred: z.string().optional().or(z.literal("")),
  timeOccurred: z.string().optional().or(z.literal("")),
  suspectsDescription: z.string().optional().or(z.literal("")),
  vehicleDescription: z.string().optional().or(z.literal("")),
  witnessInfo: z.string().optional().or(z.literal("")),
  evidenceNotes: z.string().optional().or(z.literal("")),
});

export type CrimeReport = typeof crimeReports.$inferSelect;
export type InsertCrimeReport = z.infer<typeof insertCrimeReportSchema>;

export const insertJobSchema = z.object({
  title: z.string().min(3, "Job title must be at least 3 characters"),
  company: z.string().min(2, "Company or poster name is required"),
  type: z.string().min(1, "Please select a job type"),
  description: z.string().min(20, "Please describe the job in at least 20 characters"),
  location: z.string().optional().or(z.literal("")),
  pay: z.string().optional().or(z.literal("")),
  contactName: z.string().min(2, "Contact name is required"),
  contactEmail: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  contactPhone: z.string().optional().or(z.literal("")),
  requirements: z.string().optional().or(z.literal("")),
});

export type Job = typeof jobs.$inferSelect;
export type InsertJob = z.infer<typeof insertJobSchema>;

export const insertJobSeekerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  jobTypes: z.array(z.string()).min(1, "Select at least one job type"),
  skills: z.string().optional().or(z.literal("")),
  experience: z.string().optional().or(z.literal("")),
  availability: z.string().optional().or(z.literal("")),
  preferredLocation: z.string().optional().or(z.literal("")),
  desiredPay: z.string().optional().or(z.literal("")),
  about: z.string().min(20, "Tell us a bit more about yourself (at least 20 characters)"),
});

export type JobSeeker = typeof jobSeekers.$inferSelect;
export type InsertJobSeeker = z.infer<typeof insertJobSeekerSchema>;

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
