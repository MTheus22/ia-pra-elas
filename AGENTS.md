# AGENTS.md

This file is the entry point for AI agents in this repository.

## Project

`ia-para-elas` is an MVP web app for anonymous intake and empathetic AI chat in a sensitive support context.

Core goals:

- collect structured but anonymous intake responses
- hand off to a streaming AI conversation with hidden context
- persist the session without PII
- allow later review from a simple admin view

## Primary Stack

- Next.js App Router
- React 19 + TypeScript
- Tailwind CSS v4
- shadcn/ui
- Vercel AI SDK with a provider-agnostic chat layer
- Supabase/Postgres for anonymous session persistence
- Vitest + Testing Library for unit and component tests

## Quick Layout

- `app/`: routes, pages, and route handlers
- `components/`: form, chat, admin, and UI primitives
- `lib/`: AI, validation, environment, data access, Supabase clients, and shared types
- `supabase/migrations/`: database source of truth for `sessions`
- `__tests__/`: unit, component, and integration tests
- `test/msw/`: shared MSW setup for fetch-mocked tests
- `specs/`: spec-driven delivery notes and progress tracking

## Start Here

- [README.md](./README.md): project overview and local setup
- [.github/copilot-instructions.md](./.github/copilot-instructions.md): main guidance for architecture, safety, stack, and MCPs
- [.github/instructions/cgc.instructions.md](./.github/instructions/cgc.instructions.md): when to use CodeGraphContext in this repo
- [.github/instructions/jest.instructions.md](./.github/instructions/jest.instructions.md): test guidance for Vitest and Testing Library
- [.github/instructions/integration-test.instructions.md](./.github/instructions/integration-test.instructions.md): route, Supabase, and persistence test guidance
- [.github/agents/qa.agent.md](./.github/agents/qa.agent.md): QA agent focused on unit and integration coverage
- [.vscode/mcp.json](./.vscode/mcp.json): configured MCP servers
- [specs/epic-01/progress.md](./specs/epic-01/progress.md): current MVP status and decisions
- [supabase/migrations/20260402000000_init_sessions.sql](./supabase/migrations/20260402000000_init_sessions.sql): current `sessions` schema and policies

## Workspace Skills

Use the installed workspace skills when they match the task:

- `nextjs-app-router-patterns`: App Router structure, streaming, route handlers, and server/client boundaries
- `shadcn`: component composition and shadcn/ui usage
- `supabase-postgres-best-practices`: schema, RLS, and query design
- `vercel-react-best-practices`: React and Next.js performance and implementation patterns
- `frontend-design`: interface quality and visual direction
- `web-design-guidelines`: accessibility and UX review

## MCPs

The configured MCPs are listed in [.vscode/mcp.json](./.vscode/mcp.json).

- `idp-context7`: use for current docs on libraries, SDKs, CLIs, and services
- `idp-codegraphcontext`: use for callers, callees, call chains, symbol discovery, and impact analysis in the TypeScript app code
- `idp-supabase`: use for schema, migrations, RLS, SQL, logs, and local database inspection

Prefer the MCP that matches the question:

- use Context7 for API and version-specific library questions
- use CodeGraphContext for app code relationships and impact
- use Supabase MCP for schema, policies, persisted behavior, and migration history

## Navigation Rules

- For app code, start with `app/`, `components/`, and `lib/`.
- For persistence rules, use `supabase/migrations/` and the Supabase MCP, not `docs/` summaries.
- For test behavior, check [__tests__/](./__tests__) and the repo instructions before adding new patterns.
- For project structure or delivery status, treat [specs/epic-01/progress.md](./specs/epic-01/progress.md) as the operational handoff.

## Local Environment

- Node.js 22
- npm as the package manager for this repo
- Python 3.12 for local tooling
- `mise` is available, but do not hardcode `NODE_ENV` globally
- local Supabase CLI via `npx supabase ...`

## Working Rules

- Keep the MVP simple and modular.
- Do not introduce PII.
- Treat intake, chat history, and session records as sensitive data.
- Prefer reading the concrete files over assuming conventions.
- If you need broader context, follow the linked docs instead of duplicating guidance here.