# Cambridge Connect

## Overview

A resident-first web app for Cambridge, Maryland that helps residents find the right next step for common local needs. Reduces fragmentation by centralizing information about bills, permits, city issues, senior services, and food/basic help.

**Important:** This is a local help guide, NOT an official city government website.

## Stack

- **Frontend:** React + Vite + TypeScript + Tailwind CSS + shadcn/ui
- **Backend:** Express 5 + TypeScript
- **Database:** PostgreSQL + Drizzle ORM
- **Validation:** Zod + drizzle-zod
- **Routing:** wouter (frontend)
- **Forms:** react-hook-form + @hookform/resolvers
- **State:** @tanstack/react-query

## Pages

| Route | Description |
|-------|-------------|
| `/` | Public homepage with hero, how-it-works, service cards |
| `/services` | Searchable service directory with category filters |
| `/services/:category` | Category detail page |
| `/get-help` | Intake form for residents |
| `/contact` | Contact info page |
| `/status` | Status tracker (residents look up their submissions) |
| `/calendar` | Community events calendar with overlay filters |
| `/submit-business` | Public business submission form |
| `/my-saved` | Pinned/saved items (localStorage) |
| `/survey` | Community survey (4-step) |
| `/deals` | Deal/promotion alert subscription service |
| `/report-crime` | Non-emergency crime report form |
| `/jobs` | Jobs & gigs board — browse and post local opportunities |
| `/request` | Feature/content request form (→ Google Sheets) |
| `/report-bug` | Bug report form (gamified) |
| `/bug-leaderboard` | Bug hunters leaderboard |
| `/admin` | Admin login |
| `/admin/dashboard` | Admin dashboard (protected) |

## Admin Access

- URL: `/admin`
- Default password: `cambridge2024`
- Set `ADMIN_PASSWORD` environment variable to change it

## Service Categories

1. **bills-payments** — Bills & Payments
2. **permits-forms** — Permits & Forms
3. **report-issue** — Report a City Issue
4. **senior-services** — Senior Services
5. **food-basic-help** — Food & Basic Help

## Event Calendar Categories

1. **city-government** — City Government (blue #3B82F6)
2. **community** — Community Events (green #10B981)
3. **library** — Library Programs (purple #8B5CF6)
4. **parks-rec** — Parks & Recreation (orange #F59E0B)
5. **health-safety** — Health & Safety (red #EF4444)

## Key Files

```
client/src/
├── pages/
│   ├── Home.tsx              # Homepage
│   ├── Services.tsx          # Service directory
│   ├── CategoryDetail.tsx    # Per-category page
│   ├── GetHelp.tsx           # Intake form
│   ├── Contact.tsx           # Contact page
│   ├── Status.tsx            # Status tracker
│   ├── Calendar.tsx          # Community events calendar
│   ├── SubmitBusiness.tsx    # Business submission form
│   ├── MySaved.tsx           # Pinned items page
│   ├── Survey.tsx            # Community survey
│   ├── Deals.tsx             # Deal alert subscriptions
│   ├── ReportBug.tsx         # Bug report form
│   ├── BugLeaderboard.tsx    # Bug leaderboard
│   └── admin/
│       ├── Login.tsx         # Admin login
│       └── Dashboard.tsx     # Admin dashboard
├── context/
│   └── pinned-context.tsx    # Pin/save system (localStorage)
├── components/layout/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── Shell.tsx
└── index.css                 # Theme colors (civic blue palette)

server/
├── index.ts                  # Express app + session setup
├── routes.ts                 # All API routes + DB seed
├── storage.ts                # Database CRUD layer
└── db.ts                     # Drizzle DB connection

shared/
├── schema.ts                 # Drizzle tables + Zod schemas + types
└── routes.ts                 # API contract definitions
```

## API Endpoints

### Public
- `GET /api/services` — List services (supports `?category=` and `?search=`)
- `GET /api/services/:id` — Single service
- `POST /api/requests` — Submit intake form
- `POST /api/requests/status-lookup` — Look up request status by name+phone
- `GET /api/events` — List events (supports `?startDate=`, `?endDate=`, `?calendar=`)
- `GET /api/events/:id` — Single event
- `POST /api/event-reminders` — Create reminder for event (validates event exists)
- `POST /api/business-submissions` — Submit a business
- `GET /api/business-submissions/approved` — List approved submissions
- `POST /api/survey` — Submit survey response
- `GET /api/survey/results` — Get survey aggregate results
- `POST /api/deals/subscribe` — Subscribe to deal alerts (prevents duplicates)
- `POST /api/deals/lookup` — Look up subscription by email or phone
- `GET /api/deals/manage/:token` — Get subscription by management token
- `PATCH /api/deals/manage/:token` — Update subscription (categories, active status)
- `POST /api/feature-request` — Submit content/feature request (→ Google Sheets)
- `POST /api/bugs` — Submit a bug report
- `GET /api/bugs/leaderboard` — Bug hunters leaderboard
- `GET /api/admin/me` — Check if current session is admin

### Admin Only (requires session)
- `GET /api/requests` — List all submissions (supports filters)
- `GET /api/requests/:id` — Single submission
- `PATCH /api/requests/:id` — Update status/notes/etc.
- `GET /api/requests/export` — Download CSV
- `GET /api/business-submissions` — List all submissions
- `PATCH /api/business-submissions/:id` — Update status
- `POST /api/admin/login` — Login with password
- `POST /api/admin/logout` — Logout

## Database Tables

- `requests` — Intake form submissions
- `services` — Service directory entries (seeded)
- `business_submissions` — Community business submissions
- `survey_responses` — Survey answers (jsonb)
- `bug_reports` — Bug reports with severity and points
- `events` — Community events (seeded with Cambridge events)
- `event_reminders` — Event reminder signups (email/text)
- `deal_subscribers` — Deal alert subscriptions (name, email/phone, categories[], active, lookupToken)

## Environment Variables

- `DATABASE_URL` — PostgreSQL connection string (auto-set by Replit)
- `SESSION_SECRET` — Session signing secret (auto-set)
- `ADMIN_PASSWORD` — Admin dashboard password (default: `cambridge2024`)

## Design

- Soft civic blue palette (`--primary: 210 60% 42%`)
- Background: neutral grey (`--background: 0 0% 93%`); cards (`--card: 0 0% 97%`)
- Font: DM Sans (body), Outfit (headings/display)
- Dark mode supported
- Mobile-responsive
- Large accessible inputs for older adults

## Pin/Save System

- Uses localStorage key `cambridge_pinned_items`
- PinnedItem types: "topic", "service", "resource", "submission"
- PinButton component with hover visibility on tiles

## Google Sheets Integration

- Connection: Replit Google Sheets connector (conn_google-sheet_01KMYFG0VX48F3RMC75FRVN8KP)
- Sheet name: "Cambridge Connect - Requests"
- Columns: Date | Request
- Backend file: `server/googleSheets.ts`
- HeroSearch has a persistent "Can't find it? Request it" link → `/request` page
- The dropdown also shows a request link at the bottom of every search

## RSS Job Feed Integration

- Feed URL: `https://www.choosecambridge.com/RSSFeed.aspx?CommunityJobs=False&ModID=66&CID=All-0`
- Polls every 30 minutes for new City of Cambridge job postings
- Uses `rss_guid` column on jobs table to prevent duplicate imports
- RSS jobs have `source_url` linking back to the city website
- Backend file: `server/rssFetcher.ts`
- Started automatically on server boot

## Notes

- All resource lists must be alphabetical; use real data only
- Housing and Maintenance topic uses id `"shelter"` — do NOT change
- Service data uses static JSON in topics.ts (not DB)
- Bug report points: low=10, medium=15, critical=25
