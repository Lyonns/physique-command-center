# Physique command center

A password-protected Next.js dashboard that reads a Notion physique tracker and shows:

- every body measurement graded on a five-tier ladder, with history charts
- progress over time, FFMI and natural-potential estimates (Casey Butt, Grecian ideal)
- an "attraction lens" second ladder for a few traits
- key lifts from the Strong app: e1RM, strength tiers vs bodyweight, new bests
- food and weight logging, written back to Notion
- an optional Claude coaching analysis

Each person runs their own copy with their own Notion and their own password. Nobody's data
is shared with anyone else, and none is stored in this repo.

```
app/
  page.tsx                 dashboard page
  login/page.tsx           password screen
  api/data/route.ts        GET   reads the 5 Notion tables + your profile
  api/nutrition/route.ts   POST  adds a row to the Daily Log
  api/analyze/route.ts     POST  sends your stats to Claude
  api/login|logout         sets / clears the session cookie
lib/
  notion.ts                Notion API calls (table IDs come from env vars)
  profile.ts               height, age, goal (from env vars)
  analyze.ts               Claude prompt + output schema
  auth.ts                  password check + signed cookie
  dashboard/client.js      all charts and drawing
  dashboard/markup.ts      the dashboard's HTML shell
proxy.ts                   sends anyone without a session to /login
```

## Setup

### 1. Notion: copy the tracker

Ask the owner for the Physique Tracker template link, open it, and choose **Duplicate** to
copy it into your own Notion workspace. You get five databases: **Body Log**, **Physique
Scorecard**, **Benchmark Builds**, **Daily Log** and **Lift Log**. Keep the column names as
they are: the site reads them by name. Delete the sample rows in Body Log, Daily Log and
Lift Log so you start from your own numbers.

### 2. Notion: create a connection

notion.so/profile/integrations → **New integration** → type *Internal*, pick your workspace.
Capabilities: Read content and Insert content. Copy the *Internal Integration Secret*: that's
`NOTION_TOKEN`. Then on the integration's **Access** tab, add your copied Physique Tracker page.

### 3. Find your table IDs

Each of the five databases has a *data source ID* (a UUID). In Notion, open the database's
settings menu (•••) and look for its data source → **Copy data source ID**. The menu moves
around between Notion versions; if you can't find it, ask Claude (with the Notion connector)
"what are the data source IDs of my Body Log, Physique Scorecard, Benchmark Builds, Daily Log
and Lift Log?". Paste each into the matching `NOTION_*_ID` variable. Note: the ID in a
database's page URL is usually *not* the data source ID.

### 4. Environment variables

| Name | What it is |
| --- | --- |
| `NOTION_TOKEN` | Notion integration secret (step 2) |
| `NOTION_BODY_LOG_ID`, `NOTION_SCORECARD_ID`, `NOTION_BENCHMARKS_ID`, `NOTION_DAILY_LOG_ID`, `NOTION_LIFT_LOG_ID` | Data source IDs (step 3) |
| `NOTION_PROTOCOLS_ID` | Optional: data source ID of a **Compounds & Cycles** table (dose tracking). Leave unset to hide that section |
| `APP_PASSWORD` | The password you type to open your site. You choose it |
| `SESSION_SECRET` | 32+ random characters that sign the login cookie: `openssl rand -base64 32` |
| `PROFILE_HEIGHT_IN` | Your height in inches (used for FFMI, natural potential, body fat) |
| `PROFILE_AGE` | Your age (caliper body-fat formula, AI coach) |
| `PROFILE_BIRTHDATE` | Optional, `YYYY-MM-DD`: keeps the age current automatically (overrides `PROFILE_AGE`) |
| `PROFILE_LABEL` | Short header text, e.g. `Lean athletic build` |
| `PROFILE_GOAL` | One phrase for the AI coach, e.g. `a lean 185 lb athletic physique` |
| `ANTHROPIC_API_KEY` | Optional: only for the "Run analysis" button (console.anthropic.com → API Keys; a run costs a few cents) |

Locally they go in `.env.local` (copy `.env.example`). On Vercel: Project → Settings →
Environment Variables. Never commit them.

### 5. Run it

- **Locally:** `npm install`, `cp .env.example .env.local`, fill it in, `npm run dev`, open
  http://localhost:3000.
- **Online (free):** fork or import this repo at vercel.com → Add New → Project, add the env
  vars above, Deploy.

## Logging

- **Body Log:** one row per check-in (tape measurements, calipers, grip, frame). Each column's
  description in Notion says how to measure it.
- **Daily Log:** morning weight, calories and macros. You can add days from the dashboard.
- **Lift Log:** one row per exercise per session: Date, Exercise, Top Weight (lb), Top Reps,
  Est 1RM (lb), Sets. A Strong CSV export can be converted into these rows.
- **Compounds & Cycles (optional):** one row per run of a compound: Compound (title), Category,
  Start, End (empty while running), Dose, Unit (mg / mcg / IU), Per (Week / Day / Injection),
  Injections / Week, Dose Confidence (Exact / Estimated), Notes. The dashboard shades each run on
  the charts and compares before vs during.

## Changing things

- Tiers, tier names, builds, cadences, attraction thresholds: edit them in Notion; the site
  reads them live.
- Coaching prompt or model: `lib/analyze.ts`.
- Strength standards for lifts: `LSTD` in `lib/dashboard/client.js`.
