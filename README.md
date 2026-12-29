# NOVA Supermarket

Next.js 14 (App Router) + TypeScript + Tailwind + Prisma + Supabase Postgres.

## Status
Phases 1-3 done plus a redesign (floating navbar, dark hero, bento tiles). Guest checkout, no accounts.
Still to build: admin dashboard, order emails, Stripe/MoMo, Playwright tests. Accounts and login were dropped by design.

## Setup
1. Create a Supabase project. In **SQL Editor** run, in order: `supabase/01_schema.sql`, `supabase/02_rls.sql`, `supabase/03_demo_data.sql`.
2. `cp .env.example .env` and fill `DATABASE_URL` / `DIRECT_URL` from Supabase > Project Settings > Database.
3. `npm install && npx prisma generate && npm run dev`
4. The logo is already in `public/logo.png` (favicon: `src/app/icon.png`).

Local Postgres instead: `docker compose up -d` (see comment in docker-compose.yml), then `npx prisma db push && npm run db:seed`.

## Products
Edit the products in `src/lib/site.ts`, then run `npm run db:products` to copy them into the shop database. Stock is never overwritten.

## Admin (planned)
Admin will use a single password-protected login (built in the admin phase).

## Deploy
Push to GitHub, import into Vercel, add the env vars, use Supabase's pooled URL for `DATABASE_URL`.

## Roadmap
Mobile app, WhatsApp ordering, barcode scanning for pickup, multi-branch inventory.
