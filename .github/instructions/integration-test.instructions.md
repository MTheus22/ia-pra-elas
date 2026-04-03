---
applyTo: "__tests__/integration/**"
description: "Use when creating or updating real integration tests. Use CGC MCP to trace impacted application relationships, callers, and APIs, and use Supabase MCP plus migrations when schema, SQL functions, RLS, RPCs, or persisted data semantics matter."
---

# Integration Test Instructions

Use these rules when creating or updating tests under `__tests__/integration/**`.

## Goals

- Validate real scenarios, real data, real code paths, and real flows.
- Try to expose real failures instead of writing tests merely to pass.
- Prove both the HTTP result and the persisted database effect when the risk warrants it.
- In this repository, reserve integration tests for boundaries that cross route validation, Next.js server APIs, Supabase persistence, or provider wiring.

## Required Base

- The project uses `vitest`, not Jest, even though some filenames still mention Jest instructions.
- Prefer calling route handlers directly, for example `POST(request)`, instead of spinning up the full Next.js app.
- For modules that depend on `cookies()` or `next/headers`, mock `next/headers` with `vi.mock(...)` before dynamically importing the route handler or helper under test.
- Use real `Request` objects and payloads that match `lib/validations.ts`.
- Seed only the minimal data required for the scenario.
- If the scenario depends on actual database writes, target the local Supabase stack and clean up explicit rows by id.
- When a scenario needs fetch mocking, use the shared MSW setup from `test/msw/setup.ts` and keep handlers near the test that owns the scenario.

## Investigation Workflow

1. Use CGC MCP to understand application relationships, symbol usage, callers, callees, and route-to-helper flow.
2. Read the concrete files you are testing.
3. Use Supabase MCP and `supabase/migrations/` when database schema, constraints, RLS, or persisted data rules affect the scenario.
4. Only then implement or update the test.

## What To Prove

- Expected HTTP status for success, validation failure, and infrastructure failure.
- For `app/api/chat/route.ts`, prove that invalid payloads are rejected and that the route delegates a validated request to the chat provider boundary.
- For `app/api/sessions/route.ts`, prove that validated payloads reach `createSession()` and that invalid payloads fail with the expected status.
- For `lib/db/sessions.ts`, prove the persistence contract that matters: public insert via server client and admin read/update via service-role client.
- When using a real Supabase instance, verify that the row written to `public.sessions` matches the expected `form_data`, `chat_history`, and `is_reviewed` defaults.

## Current High-Value Targets

- `app/api/chat/route.ts`
- `app/api/sessions/route.ts`
- `lib/db/sessions.ts`
- `lib/supabase/server.ts` only when cookie plumbing is part of the contract

## Supabase And RLS

- The live schema currently centers on a single `public.sessions` table.
- Current policies allow `anon` inserts and `service_role` read/update access.
- Do not invent auth flows, user roles, or soft-delete semantics that do not exist in this project yet.
- If the test claims to validate RLS, prove it against the actual local policies from `supabase/migrations/20260402000000_init_sessions.sql`.

## Test Design

- Keep one test per relevant behavior.
- Test names should describe the observable result.
- Prefer unique ids or payload markers so tests do not depend on pre-existing rows.
- Avoid brittle assertions on global totals when the database may contain unrelated rows.
- Silence `console.error` only inside suites that intentionally exercise expected error paths.
- Keep provider mocks thin. For chat streaming, mock the provider boundary instead of recreating the full SDK internals unless the adapter itself is under test.

## Do Not

- Do not turn route-handler integration tests into full browser flows.
- Do not assume local Supabase is available; if it is required and unavailable, report that as a validation gap instead of weakening the scenario.
- Do not duplicate unit coverage for `zod` details that are already exercised well in `lib/__tests__/validations.test.ts`.
- Do not create broad shared fixtures unless they clearly reduce noise without hiding intent.