import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import {
  insertRequestSchema,
  updateRequestSchema,
  insertBusinessSubmissionSchema,
  updateBusinessSubmissionSchema,
  insertSurveyResponseSchema,
  insertBugReportSchema,
  insertCrimeReportSchema,
  insertJobSchema,
  insertJobSeekerSchema,
  insertEventSchema,
  insertEventReminderSchema,
  insertDealSubscriberSchema,
  updateDealSubscriberSchema,
  insertNewsletterSubscriberSchema,
  type InsertService,
  type InsertEvent,
} from "@shared/schema";
import crypto from "crypto";
import { z } from "zod";
import { addFeatureRequest } from "./googleSheets";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "cambridge2024";

function isAdmin(req: any): boolean {
  return req.session?.isAdmin === true;
}

function requireAdmin(req: any, res: any, next: any) {
  if (!isAdmin(req)) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

async function seedEvents() {
  const existing = await storage.getEvents();
  if (existing.length > 0) return;

  const seedEventData: InsertEvent[] = [
    {
      title: "Cambridge City Council Meeting",
      description: "Regular meeting of the Cambridge City Council. Public comment period available. Agenda posted 48 hours before meeting on the city website.",
      date: "2026-03-23",
      startTime: "7:00 PM",
      endTime: "9:00 PM",
      location: "Cambridge City Hall",
      address: "305 Gay St, Cambridge, MD 21613",
      calendar: "city-government",
      color: "#3B82F6",
      organizer: "City of Cambridge",
      cost: "Free",
    },
    {
      title: "Planning & Zoning Commission",
      description: "Monthly meeting of the Planning and Zoning Commission to review development proposals, variance requests, and zoning amendments.",
      date: "2026-04-01",
      startTime: "6:00 PM",
      endTime: "8:00 PM",
      location: "Cambridge City Hall",
      address: "305 Gay St, Cambridge, MD 21613",
      calendar: "city-government",
      color: "#3B82F6",
      organizer: "City of Cambridge",
      cost: "Free",
    },
    {
      title: "Cambridge City Council Meeting",
      description: "Regular meeting of the Cambridge City Council. Public comment period available.",
      date: "2026-04-13",
      startTime: "7:00 PM",
      endTime: "9:00 PM",
      location: "Cambridge City Hall",
      address: "305 Gay St, Cambridge, MD 21613",
      calendar: "city-government",
      color: "#3B82F6",
      organizer: "City of Cambridge",
      cost: "Free",
    },
    {
      title: "Cambridge Farmers Market",
      description: "Weekly farmers market featuring local produce, baked goods, crafts, and more from Dorchester County farmers and artisans.",
      date: "2026-03-21",
      startTime: "9:00 AM",
      endTime: "1:00 PM",
      location: "Long Wharf Park",
      address: "0 High St, Cambridge, MD 21613",
      calendar: "community",
      color: "#10B981",
      organizer: "Cambridge Main Street",
      cost: "Free to attend",
    },
    {
      title: "Cambridge Farmers Market",
      description: "Weekly farmers market featuring local produce, baked goods, crafts, and more from Dorchester County farmers and artisans.",
      date: "2026-03-28",
      startTime: "9:00 AM",
      endTime: "1:00 PM",
      location: "Long Wharf Park",
      address: "0 High St, Cambridge, MD 21613",
      calendar: "community",
      color: "#10B981",
      organizer: "Cambridge Main Street",
      cost: "Free to attend",
    },
    {
      title: "Cambridge Farmers Market",
      description: "Weekly farmers market featuring local produce, baked goods, crafts, and more from Dorchester County farmers and artisans.",
      date: "2026-04-04",
      startTime: "9:00 AM",
      endTime: "1:00 PM",
      location: "Long Wharf Park",
      address: "0 High St, Cambridge, MD 21613",
      calendar: "community",
      color: "#10B981",
      organizer: "Cambridge Main Street",
      cost: "Free to attend",
    },
    {
      title: "Dorchester County Public Library Book Sale",
      description: "Annual spring book sale at the Dorchester County Public Library. Thousands of books, DVDs, and audiobooks at bargain prices. Proceeds benefit library programs.",
      date: "2026-04-11",
      startTime: "10:00 AM",
      endTime: "4:00 PM",
      location: "Dorchester County Public Library",
      address: "303 Gay St, Cambridge, MD 21613",
      calendar: "library",
      color: "#8B5CF6",
      organizer: "Friends of the Library",
      cost: "Free to attend",
    },
    {
      title: "Storytime for Kids (Ages 3-5)",
      description: "Interactive storytime with songs, crafts, and activities for preschool-aged children. No registration required.",
      date: "2026-03-25",
      startTime: "10:30 AM",
      endTime: "11:15 AM",
      location: "Dorchester County Public Library",
      address: "303 Gay St, Cambridge, MD 21613",
      calendar: "library",
      color: "#8B5CF6",
      organizer: "Dorchester County Public Library",
      cost: "Free",
    },
    {
      title: "Storytime for Kids (Ages 3-5)",
      description: "Interactive storytime with songs, crafts, and activities for preschool-aged children. No registration required.",
      date: "2026-04-01",
      startTime: "10:30 AM",
      endTime: "11:15 AM",
      location: "Dorchester County Public Library",
      address: "303 Gay St, Cambridge, MD 21613",
      calendar: "library",
      color: "#8B5CF6",
      organizer: "Dorchester County Public Library",
      cost: "Free",
    },
    {
      title: "Senior Computer Help Lab",
      description: "Drop-in computer help session for seniors. Library staff available to help with email, online forms, and basic computer skills.",
      date: "2026-03-27",
      startTime: "1:00 PM",
      endTime: "3:00 PM",
      location: "Dorchester County Public Library",
      address: "303 Gay St, Cambridge, MD 21613",
      calendar: "library",
      color: "#8B5CF6",
      organizer: "Dorchester County Public Library",
      cost: "Free",
    },
    {
      title: "Great Marsh Park Nature Walk",
      description: "Guided nature walk through Great Marsh Park. Learn about local wildlife, wetlands ecology, and the Chesapeake Bay watershed. Wear comfortable shoes.",
      date: "2026-04-05",
      startTime: "9:00 AM",
      endTime: "11:00 AM",
      location: "Great Marsh Park",
      address: "Sailwinds Park, Cambridge, MD 21613",
      calendar: "parks-rec",
      color: "#F59E0B",
      organizer: "Dorchester County Parks & Rec",
      cost: "Free",
    },
    {
      title: "Youth Basketball Open Gym",
      description: "Open gym basketball for youth ages 10-17. Adult supervision provided. Bring your own water bottle.",
      date: "2026-03-22",
      startTime: "2:00 PM",
      endTime: "4:00 PM",
      location: "Maces Lane Community Center",
      address: "Maces Ln, Cambridge, MD 21613",
      calendar: "parks-rec",
      color: "#F59E0B",
      organizer: "Dorchester County Parks & Rec",
      cost: "Free",
    },
    {
      title: "Youth Basketball Open Gym",
      description: "Open gym basketball for youth ages 10-17. Adult supervision provided. Bring your own water bottle.",
      date: "2026-03-29",
      startTime: "2:00 PM",
      endTime: "4:00 PM",
      location: "Maces Lane Community Center",
      address: "Maces Ln, Cambridge, MD 21613",
      calendar: "parks-rec",
      color: "#F59E0B",
      organizer: "Dorchester County Parks & Rec",
      cost: "Free",
    },
    {
      title: "Free Blood Pressure Screening",
      description: "Walk-in blood pressure screening provided by the Dorchester County Health Department. No appointment needed.",
      date: "2026-03-26",
      startTime: "10:00 AM",
      endTime: "12:00 PM",
      location: "Dorchester County Health Department",
      address: "3 Cedar St, Cambridge, MD 21613",
      calendar: "health-safety",
      color: "#EF4444",
      organizer: "Dorchester County Health Dept",
      cost: "Free",
    },
    {
      title: "Community CPR & First Aid Training",
      description: "Free CPR and basic first aid certification class for Cambridge residents. Space is limited — pre-registration required by calling the fire department.",
      date: "2026-04-08",
      startTime: "6:00 PM",
      endTime: "8:30 PM",
      location: "Cambridge Volunteer Fire Dept",
      address: "500 Academy St, Cambridge, MD 21613",
      calendar: "health-safety",
      color: "#EF4444",
      organizer: "Cambridge Volunteer Fire Dept",
      cost: "Free",
    },
    {
      title: "Narcan Training & Distribution",
      description: "Free Narcan training and distribution event. Learn how to recognize and respond to opioid overdoses. Open to all community members.",
      date: "2026-04-15",
      startTime: "5:00 PM",
      endTime: "7:00 PM",
      location: "Dorchester County Health Department",
      address: "3 Cedar St, Cambridge, MD 21613",
      calendar: "health-safety",
      color: "#EF4444",
      organizer: "Dorchester County Health Dept",
      cost: "Free",
    },
    {
      title: "Spring Clean-Up Day",
      description: "Annual community spring clean-up. Volunteers needed to help clean streets, parks, and public spaces. Gloves and bags provided. Meet at City Hall parking lot.",
      date: "2026-04-18",
      startTime: "8:00 AM",
      endTime: "12:00 PM",
      location: "Cambridge City Hall (parking lot)",
      address: "305 Gay St, Cambridge, MD 21613",
      calendar: "community",
      color: "#10B981",
      organizer: "Cambridge Main Street",
      cost: "Free",
    },
    {
      title: "Sailwinds Park Concert Series: Opening Night",
      description: "Kick off the spring concert series at Sailwinds Park with live local music. Bring your lawn chairs and blankets. Food vendors on site.",
      date: "2026-04-25",
      startTime: "5:00 PM",
      endTime: "8:00 PM",
      location: "Sailwinds Park",
      address: "200 Byrn St, Cambridge, MD 21613",
      calendar: "community",
      color: "#10B981",
      organizer: "Cambridge Main Street",
      cost: "Free",
    },
    {
      title: "Public Hearing: FY2027 City Budget",
      description: "Public hearing on the proposed FY2027 City of Cambridge budget. Residents are encouraged to attend and provide input on city spending priorities.",
      date: "2026-04-27",
      startTime: "7:00 PM",
      endTime: "9:00 PM",
      location: "Cambridge City Hall",
      address: "305 Gay St, Cambridge, MD 21613",
      calendar: "city-government",
      color: "#3B82F6",
      organizer: "City of Cambridge",
      cost: "Free",
    },
    {
      title: "Fishing Derby for Kids",
      description: "Annual kids fishing derby at Great Marsh Park. Ages 5-15. Prizes for biggest fish, most fish, and smallest fish. Rods and bait provided.",
      date: "2026-05-02",
      startTime: "8:00 AM",
      endTime: "11:00 AM",
      location: "Great Marsh Park",
      address: "Sailwinds Park, Cambridge, MD 21613",
      calendar: "parks-rec",
      color: "#F59E0B",
      organizer: "Dorchester County Parks & Rec",
      cost: "Free",
    },
  ];

  for (const evt of seedEventData) {
    await storage.createEvent(evt);
  }
  console.log("Database seeded with community events.");
}

async function seedDatabase() {
  const existingServices = await storage.getServices();
  if (existingServices.length > 0) return;

  const seedServices: InsertService[] = [
    {
      name: "Utility Bill Assistance",
      category: "bills-payments",
      description:
        "Help for residents struggling to pay water, electric, or other utility bills. Assistance programs may cover partial or full bill relief.",
      whoItIsFor: "Low-income residents or those facing hardship who need help covering utility costs.",
      whatYouNeed: "Recent utility bill, proof of income, government-issued ID.",
      officialLink: "https://www.mdhope.dhcd.maryland.gov/",
      phone: "410-228-3130",
      email: null,
      notes: "Maryland HOPE and local programs may have income limits. Apply before service is shut off.",
      tags: ["utility", "bill", "electric", "water", "assistance", "low-income"],
    },
    {
      name: "Online Bill Payment (City of Cambridge)",
      category: "bills-payments",
      description:
        "Pay your Cambridge city bills online, including water and sewer bills, directly through the city portal.",
      whoItIsFor: "All Cambridge residents with a city utility or municipal bill.",
      whatYouNeed: "Account number from your bill statement.",
      officialLink: "https://www.ci.cambridge.md.us/",
      phone: "410-228-4040",
      email: null,
      notes: "If you do not know your account number, call the City Finance Department.",
      tags: ["payment", "online", "water", "sewer", "city bill"],
    },
    {
      name: "Building Permit Applications",
      category: "permits-forms",
      description:
        "Apply for construction, renovation, or repair permits for properties in Cambridge. Required for most structural work.",
      whoItIsFor: "Homeowners, contractors, and businesses planning construction or renovation projects.",
      whatYouNeed: "Property address, description of work, contractor license (if applicable), site plans for larger projects.",
      officialLink: "https://www.ci.cambridge.md.us/departments/",
      phone: "410-228-3337",
      email: null,
      notes: "Minor repairs may not require a permit. Call to confirm before starting work.",
      tags: ["permit", "building", "construction", "renovation", "zoning"],
    },
    {
      name: "City Forms & Ordinances",
      category: "permits-forms",
      description:
        "Access Cambridge city forms, local ordinances, and official documents for residents and businesses.",
      whoItIsFor: "Anyone needing official city forms or information about local codes and rules.",
      whatYouNeed: "None required to view forms online.",
      officialLink: "https://www.ci.cambridge.md.us/",
      phone: "410-228-4040",
      email: "info@ci.cambridge.md.us",
      notes: "If you cannot find what you need online, call City Hall directly.",
      tags: ["forms", "ordinances", "codes", "documents", "city hall"],
    },
    {
      name: "Report a City Issue (311 or City Hall)",
      category: "report-issue",
      description:
        "Report potholes, street light outages, abandoned vehicles, overgrown lots, illegal dumping, or other city maintenance issues.",
      whoItIsFor: "Any Cambridge resident who spots a problem that needs city attention.",
      whatYouNeed: "Location address or cross streets, description of the issue.",
      officialLink: "https://www.ci.cambridge.md.us/",
      phone: "410-228-4040",
      email: "info@ci.cambridge.md.us",
      notes: "For emergencies, call 911. For non-emergency police, call the Dorchester County Sheriff.",
      tags: ["pothole", "street light", "abandoned vehicle", "dumping", "maintenance", "complaint"],
    },
    {
      name: "Senior Meals Program",
      category: "senior-services",
      description:
        "Hot meals delivered to homebound seniors or available at congregate sites in Dorchester County, including Cambridge.",
      whoItIsFor: "Adults 60 and older living in Dorchester County.",
      whatYouNeed: "Age verification, brief intake call to set up delivery or confirm site location.",
      officialLink: "https://www.dorcounty.com/aging",
      phone: "410-228-1700",
      email: null,
      notes: "Home-delivered meals available for those unable to travel. Small suggested donation, but no one turned away.",
      tags: ["senior", "meals", "food", "homebound", "nutrition", "60+"],
    },
    {
      name: "Food Assistance & Pantries",
      category: "food-basic-help",
      description:
        "Find local food pantries, SNAP enrollment help, and emergency food assistance in Cambridge and Dorchester County.",
      whoItIsFor: "Any resident facing food insecurity or needing help with groceries.",
      whatYouNeed: "Some pantries require proof of address. SNAP requires income documentation.",
      officialLink: "https://www.marylandsnap.com/",
      phone: "410-228-5900",
      email: null,
      notes: "Dorchester County Department of Social Services can help with SNAP enrollment. Local churches also operate pantries.",
      tags: ["food", "pantry", "SNAP", "groceries", "hunger", "basic needs"],
    },
  ];

  for (const svc of seedServices) {
    await storage.createService(svc);
  }

  console.log("Database seeded with sample services.");
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await seedDatabase();
  await seedEvents();

  // === ADMIN AUTH ===

  app.get(api.admin.me.path, (req, res) => {
    res.json({ isAdmin: isAdmin(req) });
  });

  app.post(api.admin.login.path, (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
      (req as any).session.isAdmin = true;
      return res.json({ success: true });
    }
    return res.status(401).json({ message: "Invalid password" });
  });

  app.post(api.admin.logout.path, (req, res) => {
    (req as any).session.destroy(() => {
      res.json({ success: true });
    });
  });

  // === SERVICES (Public) ===

  app.get(api.services.list.path, async (req, res) => {
    try {
      const { category, search } = req.query as {
        category?: string;
        search?: string;
      };
      const result = await storage.getServices({ category, search });
      res.json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.services.get.path, async (req, res) => {
    try {
      const svc = await storage.getService(Number(req.params.id));
      if (!svc) return res.status(404).json({ message: "Service not found" });
      res.json(svc);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // === BUSINESS SUBMISSIONS ===

  // Public: submit a business
  app.post(api.businessSubmissions.create.path, async (req, res) => {
    try {
      const input = insertBusinessSubmissionSchema.parse(req.body);
      const created = await storage.createBusinessSubmission(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join("."),
        });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Public: get approved submissions (for display in directory)
  app.get(api.businessSubmissions.listApproved.path, async (req, res) => {
    try {
      const result = await storage.getApprovedBusinessSubmissions();
      res.json(result);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Admin: list all submissions
  app.get(api.businessSubmissions.list.path, requireAdmin, async (req, res) => {
    try {
      const { status } = req.query as { status?: string };
      const result = await storage.getBusinessSubmissions(status);
      res.json(result);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Admin: update (approve / reject / edit)
  app.patch(api.businessSubmissions.update.path, requireAdmin, async (req, res) => {
    try {
      const updates = updateBusinessSubmissionSchema.parse(req.body);
      const updated = await storage.updateBusinessSubmission(Number(req.params.id), updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // === REQUESTS ===

  app.get("/api/requests/export", requireAdmin, async (req, res) => {
    try {
      const allRequests = await storage.getRequests();
      const headers = [
        "ID", "Date", "Name", "Email", "Phone", "Category", "Description",
        "Preferred Contact", "Wants Callback", "Urgency", "Status",
        "Assigned To", "Follow Up Date", "Referral", "Notes",
      ];
      const rows = allRequests.map((r) => [
        r.id,
        r.createdAt?.toISOString() ?? "",
        r.fullName,
        r.email,
        r.phone,
        r.category,
        `"${(r.description || "").replace(/"/g, '""')}"`,
        r.preferredContact,
        r.wantsCallback ? "Yes" : "No",
        r.urgencyLevel,
        r.status,
        r.assignedTo ?? "",
        r.followUpDate ?? "",
        r.referralDestination ?? "",
        `"${(r.internalNotes || "").replace(/"/g, '""')}"`,
      ]);
      const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", "attachment; filename=cambridge-requests.csv");
      res.send(csv);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/requests/status-lookup", async (req, res) => {
    try {
      const { name, phone } = req.body as { name?: string; phone?: string };
      if (!name || !phone) {
        return res.status(400).json({ message: "Name and phone required" });
      }
      const all = await storage.getRequests({ search: phone });
      const matched = all.filter(
        (r) =>
          r.fullName.toLowerCase().includes(name.toLowerCase()) &&
          r.phone.includes(phone.trim())
      );
      if (matched.length === 0) {
        return res.status(404).json({ message: "No record found" });
      }
      const safe = matched.map((r) => ({
        id: r.id,
        category: r.category,
        status: r.status,
        urgencyLevel: r.urgencyLevel,
        description: r.description,
        createdAt: r.createdAt,
      }));
      res.json(safe);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.requests.list.path, requireAdmin, async (req, res) => {
    try {
      const { category, status, search } = req.query as {
        category?: string;
        status?: string;
        search?: string;
      };
      const result = await storage.getRequests({ category, status, search });
      res.json(result);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.requests.get.path, requireAdmin, async (req, res) => {
    try {
      const req_ = await storage.getRequest(Number(req.params.id));
      if (!req_) return res.status(404).json({ message: "Request not found" });
      res.json(req_);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.requests.create.path, async (req, res) => {
    try {
      const input = insertRequestSchema.parse(req.body);
      const created = await storage.createRequest(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join("."),
        });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.patch(api.requests.update.path, requireAdmin, async (req, res) => {
    try {
      const updates = updateRequestSchema.parse(req.body);
      const updated = await storage.updateRequest(Number(req.params.id), updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // === SURVEY ===

  app.post("/api/survey", async (req, res) => {
    try {
      const parsed = insertSurveyResponseSchema.parse(req.body);
      const result = await storage.createSurveyResponse(parsed as Record<string, unknown>);
      res.status(201).json(result);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/survey/results", async (_req, res) => {
    try {
      const results = await storage.getSurveyResults();
      res.json(results);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // === EVENTS ===

  app.get("/api/events", async (req, res) => {
    try {
      const { startDate, endDate, calendar } = req.query as {
        startDate?: string;
        endDate?: string;
        calendar?: string;
      };
      const result = await storage.getEvents({ startDate, endDate, calendar });
      res.json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/events/:id", async (req, res) => {
    try {
      const evt = await storage.getEvent(Number(req.params.id));
      if (!evt) return res.status(404).json({ message: "Event not found" });
      res.json(evt);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/event-reminders", async (req, res) => {
    try {
      const parsed = insertEventReminderSchema.parse(req.body);
      const event = await storage.getEvent(parsed.eventId);
      if (!event) {
        return res.status(404).json({ message: "Event not found" });
      }
      const created = await storage.createEventReminder(parsed);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // === BUG REPORTS (Gamification) ===

  app.post("/api/bugs", async (req, res) => {
    try {
      const parsed = insertBugReportSchema.parse(req.body);
      const created = await storage.createBugReport(parsed);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // === CRIME REPORTS ===

  app.post("/api/crime-reports", async (req, res) => {
    try {
      const parsed = insertCrimeReportSchema.parse(req.body);
      const created = await storage.createCrimeReport(parsed);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // === JOBS / GIGS ===

  app.get("/api/jobs", async (req, res) => {
    try {
      const filters: { type?: string; search?: string } = {};
      if (req.query.type) filters.type = req.query.type as string;
      if (req.query.search) filters.search = req.query.search as string;
      const jobsList = await storage.getJobs(filters);
      res.json(jobsList);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/jobs/:id", async (req, res) => {
    try {
      const job = await storage.getJob(parseInt(req.params.id));
      if (!job) return res.status(404).json({ message: "Job not found" });
      res.json(job);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/jobs", async (req, res) => {
    try {
      const parsed = insertJobSchema.parse(req.body);
      const jobData = {
        ...parsed,
        status: "active",
      };
      const created = await storage.createJob(jobData as any);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // === JOB SEEKERS (Looking for Work) ===

  app.get("/api/job-seekers", async (req, res) => {
    try {
      const filters: { type?: string; search?: string } = {};
      if (req.query.type) filters.type = req.query.type as string;
      if (req.query.search) filters.search = req.query.search as string;
      const seekers = await storage.getJobSeekers(filters);
      res.json(seekers);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/job-seekers", async (req, res) => {
    try {
      const parsed = insertJobSeekerSchema.parse(req.body);
      const created = await storage.createJobSeeker(parsed);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // === DEAL SUBSCRIPTIONS ===

  app.post("/api/deals/subscribe", async (req, res) => {
    try {
      const parsed = insertDealSubscriberSchema.parse(req.body);
      if (parsed.email) {
        const existing = await storage.getDealSubscriberByEmail(parsed.email);
        if (existing) {
          return res.status(409).json({ message: "A subscription already exists for that email. Use 'Manage Existing Subscription' to update your preferences." });
        }
      }
      const lookupToken = crypto.randomBytes(16).toString("hex");
      const created = await storage.createDealSubscriber({ ...parsed, lookupToken });
      res.status(201).json({ subscriber: created, token: created.lookupToken });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/deals/lookup", async (req, res) => {
    try {
      const { email, phone } = req.body as { email?: string; phone?: string };
      if (!email && !phone) {
        return res.status(400).json({ message: "Email or phone is required" });
      }
      let sub;
      if (email) {
        sub = await storage.getDealSubscriberByEmail(email);
      } else if (phone) {
        sub = await storage.getDealSubscriberByPhone(phone);
      }
      if (!sub) {
        return res.status(404).json({ message: "No subscription found. Try subscribing instead!" });
      }
      res.json(sub);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/deals/manage/:token", async (req, res) => {
    try {
      const sub = await storage.getDealSubscriberByToken(req.params.token);
      if (!sub) {
        return res.status(404).json({ message: "Subscription not found" });
      }
      res.json(sub);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.patch("/api/deals/manage/:token", async (req, res) => {
    try {
      const sub = await storage.getDealSubscriberByToken(req.params.token);
      if (!sub) {
        return res.status(404).json({ message: "Subscription not found" });
      }
      const updates = updateDealSubscriberSchema.parse(req.body);
      const updated = await storage.updateDealSubscriber(sub.id, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/bugs/leaderboard", async (_req, res) => {
    try {
      const leaderboard = await storage.getBugLeaderboard();
      res.json(leaderboard);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/feature-request", async (req, res) => {
    try {
      const { request } = req.body;
      if (!request || typeof request !== "string" || !request.trim()) {
        return res.status(400).json({ message: "Request is required" });
      }
      const result = await addFeatureRequest(request.trim());
      res.json({ message: "Request submitted successfully", spreadsheetId: result.spreadsheetId });
    } catch (err) {
      console.error("Feature request error:", err);
      res.status(500).json({ message: "Failed to submit request. Please try again later." });
    }
  });

  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const parsed = insertNewsletterSubscriberSchema.parse(req.body);
      const existing = await storage.getNewsletterSubscriberByEmail(parsed.email);
      if (existing && existing.active) {
        return res.status(400).json({ message: "Email already subscribed" });
      }
      if (existing && !existing.active) {
        res.json({ message: "Welcome back! Reactivated your subscription." });
        return;
      }
      await storage.createNewsletterSubscriber(parsed.email);
      res.json({ message: "Successfully subscribed to our newsletter" });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error("Newsletter subscribe error:", err);
      res.status(500).json({ message: "Failed to subscribe. Please try again." });
    }
  });

  return httpServer;
}
