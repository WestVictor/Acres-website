# ACRES 2026

Website and registration system for **ACRES** — the African Construction and
Real Estate Exhibition/Summit, 12–14 November 2026, Obi Wali International
Conference Centre, Port Harcourt.

Built with [Next.js](https://nextjs.org) (App Router), [Supabase](https://supabase.com)
(Postgres, Auth), and [Resend](https://resend.com) for transactional email.

## Features

- **Marketing site** — hero, about, program, speakers, partners, venue, and
  CTA sections.
- **Registration** — separate forms for attendees, exhibitors, and on-site
  vendors, each validated client- and server-side against the event's
  registration form.
- **Attendee ticketing** — on registration, each attendee gets a unique code
  and a QR code, delivered as a PDF ticket by email. Resubmitting the same
  email resends the original ticket instead of creating a duplicate.
- **Gate check-in** — scanning a ticket's QR opens a page that confirms the
  attendee and marks them checked in, with protection against double
  check-ins.
- **Admin dashboard** — authenticated view of live registration counts,
  per-category data tables, and CSV export.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in the values — see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project → Settings → Data API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project → Settings → API Keys → Publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase project → Settings → API Keys → Secret key (server-only, never expose to the client) |
| `RESEND_API_KEY` | [resend.com/api-keys](https://resend.com/api-keys) |
| `RESEND_FROM_EMAIL` | `onboarding@resend.dev` until a sending domain is verified in Resend |
| `NEXT_PUBLIC_SITE_URL` | The site's public URL — encoded into each attendee's check-in QR code |

### Database

Run [`supabase/schema.sql`](supabase/schema.sql) once in the Supabase
project's SQL Editor. It creates the `attendees`, `exhibitors`, and `vendors`
tables with Row Level Security enabled and no policies — all reads/writes go
through server-side code using the service role key, so the tables are
unreachable directly from the browser.

### Admin login

There's no public sign-up for `/admin`. Create the admin account manually in
Supabase under Authentication → Users → Add user (or Invite user, which
emails them a link to set their own password).

For full setup details (Resend domain verification, deploying, known
limitations) see [`docs/HANDOFF.md`](docs/HANDOFF.md).

## Project structure

```
app/
  page.tsx                    Homepage
  register/                   Registration forms (attendee, exhibitor, vendor)
  checkin/[code]/              Gate check-in page (opened by scanning a ticket QR)
  admin/                      Authenticated dashboard
  api/                        Route handlers backing the forms, check-in, and admin export
components/
  home/                       Homepage sections
  forms/                      Registration form components
  admin/, checkin/, ui/       Supporting components
lib/                          Validation schemas, Supabase clients, email, PDF, QR generation
supabase/schema.sql           Database schema
```

## Scripts

```bash
npm run dev      # start the dev server
npm run build    # production build
npm run start    # run a production build
npm run lint     # eslint
```

## Deployment

Deploys cleanly to [Vercel](https://vercel.com) (or any Next.js host) — add
the same environment variables under the project's settings.
