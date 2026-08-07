# PriceVerse

Price comparison homepage for discovering smarter deals across popular shopping stores.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/priceverse` — the frontend-only PriceVerse homepage
- `lib/api-spec/openapi.yaml` — shared API contract, reserved for future backend work
- `artifacts/api-server` — shared API server, not used by the first PriceVerse homepage

## Architecture decisions

- The first milestone is intentionally frontend-only, using curated local mock data; backend price feeds come later.
- The homepage is kept at the root route so it is immediately visible in the Replit preview.

## Product

- Discover shopping categories and popular stores
- Search and filter curated trending deals
- Save products locally during the current session
- Switch between light and dark themes
- Use responsive navigation on mobile and desktop

## User preferences

- The user is a beginner and prefers step-by-step explanations before and after implementation.

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
