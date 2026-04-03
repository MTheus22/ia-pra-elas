---
applyTo: "__tests__/**/*"
description: "Use when creating or updating Jest tests. Prefer behavior-focused coverage, choose the correct test layer early, and keep mocks, fixtures, and assertions minimal and deterministic."
---

#  Test Instructions

The current repository test runner is `vitest` with React Testing Library and `@testing-library/jest-dom/vitest`.

## Purpose

- Test behavior that matters to users, callers, permissions, data flow, and regressions.
- Write tests to reveal failures, not to confirm implementation details.

## Choose The Right Layer

- Use unit tests for isolated logic and transformations.
- Use component tests for loading, empty, error, success, and interaction flows.
- Use integration tests when route behavior, Supabase persistence, RLS, or server-only boundaries are part of the contract.
- Use CGC MCP to trace impacted symbols and callers before adding broad coverage.
- Use Supabase MCP and migrations when database rules affect the expected result.

## Test Design

- Keep each test focused on one observable behavior.
- Cover the main success path, the main failure path, and meaningful edge cases.
- Cover public behavior of functions, hooks, components, route handlers, and data helpers.
- Include authorization, validation, error handling, loading states, empty states, and important branching when they affect user or system behavior.
- Protect data transformations that can silently regress.
- Name tests by outcome, not by implementation.
- Assert outputs, rendered states, status codes, redirects, or persisted effects.
- Avoid assertions on internal calls unless that interaction is the contract.
- Keep user-facing assertions in Portuguese when the UI copy is Portuguese.
- Prefer explicit assertions over snapshots.

## Isolation Rules

- Mock external boundaries, not internal code paths, unless isolation is the point of the test.
- Mock network, AI providers, Supabase clients, `fetch`, and browser-only APIs at the boundary for non-integration tests.
- Keep fixtures small, explicit, and scenario-specific.
- Reset mocks and shared state between tests.
- Do not rely on time, randomness, environment leakage, or test order.
- For stream-based UI flows, mock `ReadableStream`, readers, or provider adapters deterministically instead of depending on timing.

## Project Rules

- Mirror real payload shapes from `lib/types/` and `lib/validations.ts` in mocks and fixtures.
- For Next.js route handlers, verify status code and response body instead of framework internals.
- For Supabase mocks, mirror the real chained query API used by `lib/db/sessions.ts`.
- For client-side async effects, wait for the final user-visible state instead of asserting intermediate timing-sensitive details.
- When testing `ScrollArea`, preserve the contract that refs must point to the actual scrollable viewport.
- When testing `ChatContainer`, validate observable behavior such as streaming text, disabled input during send, end-session handling, and error messaging.
- When testing `IntakeForm`, interact through the rendered radio-button semantics instead of reaching into implementation details.
- Update or add tests in the same task when behavior changes or a bug is fixed.

## Quality Bar

- Keep tests readable, short, and diagnostic.
- Prefer a few strong assertions over broad incidental coverage.
- Suppress expected error logs only locally inside the affected test or suite.
- Avoid noisy assertions such as full DOM dumps unless they materially improve diagnosis.
- Do not add abstractions that hide the scenario being validated.