# Mood Tracker

## What This Does
A mobile-first mood tracking app. Users log in and check in once per day — mood, hours of sleep, and an optional reflection with tags — through a multi-step modal. The dashboard shows today's check-in, average mood/sleep over the last 5 check-ins, and a color-coded mood & sleep trend chart. Entries are persisted per user in MongoDB; logging again on the same day updates that day's entry.

## Tech Stack
- Next.js 15 (App Router), TailwindCSS 4, TypeScript
- NextAuth (credentials) for authentication
- Prisma + MongoDB for the database

## Prerequisites
- Node.js 18+
- A MongoDB database (local or Atlas)

## Setup
1. Clone the repo
2. Copy `.env.example` to `.env` and fill in your `DATABASE_URL` and `NEXTAUTH_SECRET`
3. `npm install`
4. `npx prisma generate`
5. `npm run dev`

## Architecture
- `src/lib/env.ts` — Zod-validated environment variables (fail fast on misconfiguration)
- `src/lib/services/` — all database access (Prisma) lives here; routes/actions never query directly
- `src/lib/validations/` — shared Zod schemas for API and Server Action input validation
- `src/lib/moods.ts` — single source of truth for mood levels (labels, emoji, colors, quotes), sleep buckets, and tags
- `src/lib/utils.ts` — `ok()` / `fail()` helpers so every API response is `{ success, message, data? }`
- `src/app/actions/` — Server Actions (e.g. `logMoodAction` saves the daily check-in and revalidates the dashboard)
- `src/types/` — shared types + NextAuth session augmentation
- `src/hooks/` — client-side data fetching (e.g. `useAuth`)
- `src/components/ui/` — generic building blocks (`Button`, `Input`, `Logo`)
- `src/components/mood/` — dashboard components; the page is a Server Component that
  reads entries directly from the service, only the log-mood modal is client-side
- `src/middleware.ts` — redirects logged-out users away from protected pages and
  routes users without a profile name to `/complete-profile`

## Data Model
`MoodEntry` (MongoDB via Prisma): one entry per user per calendar day
(`@@unique([userId, date])`) storing `mood` (1–5), `sleepHours`, optional
`reflection`, and up to 3 `tags`. Saving twice on the same day upserts.

## Pages
| Route               | Description                                          |
|---------------------|------------------------------------------------------|
| `/`                 | Log in / sign up                                     |
| `/complete-profile` | Set display name after first login                   |
| `/dashboard`        | Mood tracker dashboard (live data + check-in modal)  |
| `/history`          | Past check-ins — edit or delete any entry            |

## API Overview
| Method | Endpoint                | Description                  |
|--------|-------------------------|------------------------------|
| POST   | /api/register           | Register a new user          |
| POST   | /api/user/update-name   | Set the user's display name  |
| *      | /api/auth/[...nextauth] | NextAuth session endpoints   |

## Dashboard UI Components
All dashboard mockup components live in `src/components/mood/`:
- `MoodHeader` — logo + title + profile avatar
- `GreetingSection` — greeting, prompt, date
- `MoodCard` — current mood with emoji illustration and quote
- `SleepCard` — last night's sleep
- `ReflectionCard` — daily reflection with hashtags
- `InsightCard` — plain-language weekly insight computed from mood × sleep data
- `TrendsChart` — SVG chart: sleep bars with a mood line/emoji overlay per day
- `LogMoodModal` — multi-step check-in popup (also edits existing entries)
- `HistoryList` — past check-ins with edit and delete actions
