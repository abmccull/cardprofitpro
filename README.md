# CardProfitPro

CardProfitPro is a Next.js app for tracking sports-card inventory, estimating profit and ROI, and researching market opportunities. Authentication is handled by Clerk. Application data lives in Supabase. Optional integrations include eBay, PSA, OpenAI, and Stripe.

This README is the setup path for a new developer.

## Prerequisites

- Node.js 22
- npm 10 or newer
- A Clerk application
- A Supabase project

Optional, depending on the screens you need:

- eBay developer credentials
- PSA API credentials
- OpenAI API key
- Stripe keys

## 1. Install

```bash
git clone https://github.com/abmccull/cardprofitpro.git
cd cardprofitpro
npm ci
```

## 2. Configure environment variables

Copy the example file and fill in real values from your Clerk and Supabase dashboards:

```bash
cp .env.example .env.local
```

Required for local boot:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk browser key |
| `CLERK_SECRET_KEY` | Clerk server key |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only admin key |
| `NEXT_PUBLIC_APP_URL` | Usually `http://localhost:3000` |

Add eBay, PSA, OpenAI, and Stripe values when you work on those features. Never commit `.env.local`. The service-role key must stay on the server.

Clerk sign-in and sign-up routes live under `/auth/sign-in` and `/auth/sign-up`. Point the Clerk dashboard at those paths if you change the defaults.

Create a Clerk JWT template named `supabase` so browser and server Supabase clients can send the signed-in user token. Without that template, those clients fall back to the anonymous key and RLS policies that depend on `auth.uid()` will not see the Clerk user.

## 3. Prepare the database

CardProfitPro expects Supabase tables for users, cards, analytics, tasks, watchlists, eBay tokens, and related records.

Use one of these paths:

1. Follow [docs/MANUAL_DB_SETUP.md](./docs/MANUAL_DB_SETUP.md) in the Supabase SQL editor. This is the reliable option.
2. If you already have a service-role key and a disposable development project, you can try:

```bash
npm run setup-db
```

The setup script is experimental and should never be pointed at production.

Row Level Security examples in the setup docs still use `auth.uid()`. With the Clerk `supabase` JWT template, `auth.uid()` is the Clerk user id. Some tables still store the Supabase `users.id` UUID in `owner_id`, so review policies before relying on RLS alone. Several server helpers currently use the service-role key and enforce ownership in application code.

## 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful routes:

- `/` marketing homepage
- `/dashboard` signed-in overview
- `/my-cards` inventory
- `/card-profit-pulse` opportunity table
- `/card-discovery` eBay search
- `/debug` local database diagnostics

`/debug` and `/debug-actions/create-test-card` are disabled in production.

## 5. Verify your checkout

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

GitHub Actions runs the same checks on pull requests.

## Project layout

- `src/app` — App Router pages and API routes
- `src/app/(dashboard)` — signed-in product screens
- `src/components` — UI components
- `src/lib` — auth helpers, profit math, eBay/PSA clients, Supabase clients
- `src/lib/*.test.ts` — unit tests for core logic
- `docs/` — setup notes and the December 2026 audit
- `public/` — static assets

## Authentication model

1. The user signs in with Clerk.
2. Middleware protects dashboard routes.
3. API routes and server actions read the Clerk user id.
4. `/api/users/sync` upserts a `users` row keyed by `clerk_id`.
5. Card ownership checks accept the Clerk id and the mapped Supabase user id.

Do not trust client-supplied user ids or `X-Clerk-User-Id` headers.

## Common issues

**Missing environment variables.** Restart `npm run dev` after editing `.env.local`.

**Build fails on `useSearchParams()`.** Pages that read search params must wrap that subtree in React `Suspense`.

**Supabase queries return empty results.** Confirm the tables exist, the signed-in Clerk user has been synced, and `owner_id` matches the Clerk id or mapped `users.id`.

**Type errors after pulling.** Run `npm ci`, then `npm run typecheck`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint via Next.js |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest unit tests |
| `npm run test:coverage` | Unit tests with coverage |
| `npm run setup-db` | Experimental database setup |

## Further reading

- [December 2026 audit](./docs/AUDIT-2026-12.md)
- [Manual database setup](./docs/MANUAL_DB_SETUP.md)
- [Debug and fix guide](./docs/DEBUG_AND_FIX.md)
- [Next.js docs](https://nextjs.org/docs)
- [Clerk docs](https://clerk.com/docs)
- [Supabase docs](https://supabase.com/docs)
