---
description: "Use when working with CodeGraphContext (CGC), CGC MCP, code graph queries, impact analysis, callers/callees, or deciding between CGC and Supabase MCP in this repository."
---

# CGC Instructions

Use CGC for application-code analysis over the TypeScript/Next.js codebase in this repository.

## Preferred Interface

- Prefer the `idp-codegraphcontext` MCP during normal agent work.
- If needed comand line can be used: `cgc` (`.venv/bin/cgc`). Must kill the MCP process for unlock kuzu.
- If the graph is unavailable or stale, fall back to direct file reads plus search, or explicitly reindex through the available CGC tooling before relying on impact analysis.

## Good Uses

- callers and callees
- call chains
- imports and module dependencies
- symbol discovery
- dead code and complexity
- route -> service -> helper tracing

Good targets in this repo:

- `SessionFlow`
- `ChatContainer`
- `IntakeForm`
- `buildSystemPrompt()`
- `createSession()`, `listSessions()`, `getSession()`, `markSessionReviewed()`
- `createSupabaseServerClient()` and `createSupabaseAdminClient()`
- route handlers in `app/api/chat/route.ts` and `app/api/sessions/route.ts`
- shared helpers under `lib/ai/**`, `lib/db/**`, `lib/supabase/**`, and `lib/validations.ts`

## Do Not Use CGC As Source Of Truth For

- schema and migration history
- RLS and authorization semantics
- triggers and SQL side effects
- `SECURITY DEFINER` behavior
- RPC/PostgREST semantics
- RLS policies for `sessions`

For those, use the `idp-supabase` MCP and inspect `supabase/migrations/` directly.

## Repository Notes

- Index scope is controlled by `.cgcignore`.
- `.cgcignore` intentionally excludes tests, specs, markdown docs, and `supabase/migrations/`; use direct file reads for those areas.
- The repository currently has no checked-in `.codegraphcontext/` directory and no local wrapper script. Do not assume either exists.
- Treat CGC as a code-navigation accelerator, not a replacement for reading the concrete files you plan to change.

## Investigation Order

1. Use CGC MCP to find affected app code.
2. Read the concrete files.
3. If database logic, schema, or RLS is involved, switch to Supabase MCP and migrations.
4. Only then implement changes.