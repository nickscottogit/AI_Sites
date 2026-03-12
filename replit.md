# Cambridge Help Desk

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
│   └── admin/
│       ├── Login.tsx         # Admin login
│       └── Dashboard.tsx     # Admin dashboard
├── hooks/
│   ├── use-services.ts       # Service API hooks
│   ├── use-requests.ts       # Request/intake hooks
│   └── use-admin.ts          # Admin auth hooks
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
- `GET /api/admin/me` — Check if current session is admin

### Admin Only (requires session)
- `GET /api/requests` — List all submissions (supports filters)
- `GET /api/requests/:id` — Single submission
- `PATCH /api/requests/:id` — Update status/notes/etc.
- `GET /api/requests/export` — Download CSV
- `POST /api/admin/login` — Login with password
- `POST /api/admin/logout` — Logout

## Environment Variables

- `DATABASE_URL` — PostgreSQL connection string (auto-set by Replit)
- `SESSION_SECRET` — Session signing secret (auto-set)
- `ADMIN_PASSWORD` — Admin dashboard password (default: `cambridge2024`)

## Design

- Soft civic blue palette (`--primary: 210 60% 42%`)
- Font: DM Sans (body), Outfit (headings/display)
- Dark mode supported
- Mobile-responsive
- Large accessible inputs for older adults
