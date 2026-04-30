# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

- **`artifacts/ems`** (web, slug `ems`, previewPath `/`) — TeamPulse, an Employee Management System with Clerk auth, dashboard stats, and full employee CRUD (Name, Email, Phone, Role, Salary). Built with React + Vite, wouter, react-hook-form + Zod, Tailwind/shadcn, framer-motion. Auth via Clerk (`@clerk/react`); protected routes redirect to `/sign-in`.
- **`artifacts/api-server`** (api, mounted at `/api`) — Express + Drizzle backend exposing `/api/employees` CRUD and `/api/stats/{summary,by-role,recent}`. All routes protected with `requireAuth` (Clerk). Uses `clerkProxyMiddleware` for token verification.
- **`artifacts/mockup-sandbox`** (design canvas) — component prototyping sandbox.

## Auth

- Clerk (Replit-managed) configured via `setupClerkWhitelabelAuth`. Required envs: `CLERK_SECRET_KEY`, `CLERK_PUBLISHABLE_KEY`, `VITE_CLERK_PUBLISHABLE_KEY`.
- Server middleware: `artifacts/api-server/src/middlewares/requireAuth.ts` (uses `getAuth(req)`).
- Client provider: `<ClerkProvider>` with `appearance={{ baseTheme: shadcn }}`; pages `/sign-in`, `/sign-up`.

## Data

- Schema: `lib/db/src/schema/employees.ts` — `employees` table (id, name, email unique, phone, role, salary numeric(12,2), createdAt, updatedAt).
- Seeded with 7 sample employees on first run.
- API contract: `lib/api-spec/openapi.yaml`. Generated outputs:
  - `@workspace/api-client-react` — React Query hooks.
  - `@workspace/api-zod` — Zod schemas (e.g. `CreateEmployeeBody`, `UpdateEmployeeBody`). Import schemas from here, hooks from `api-client-react`.
