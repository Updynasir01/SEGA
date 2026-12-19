# SEGA — Somali Environmental & Geospatial Academy

Public website and technical foundation for SEGA, an online learning academy focused on GIS, environmental science, climate, hydrology, and disaster risk management.

## Phase 1 scope

This repository currently includes:

- Public academy website
- Course discovery with search and filters
- Contact form with validation
- Sign-in and registration interfaces
- Drizzle schema and Neon PostgreSQL connection structure
- Auth.js route and configuration prepared for the next phase

## Getting started

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database

1. Create a Neon PostgreSQL database.
2. Add `DATABASE_URL` to `.env.local`.
3. Push the schema:

```bash
npm run db:push
```

4. Optional: seed categories and draft sample courses:

```bash
npm run db:seed
```

Sample catalogue records are for development only and are stored as drafts.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checks
- `npm run db:push` — apply the Drizzle schema to Neon
- `npm run db:seed` — insert development sample data
