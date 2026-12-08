# B9: Backend Test Plan

| Field | Value |
|---|---|
| **Title** | Backend Test Plan |
| **Owner** | Tech Lead & QA |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B9 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | P4, D8, S8 |

## Purpose
Defines backend test pyramid, mandatory RLS/auth/idempotency gates, and test data policy.

## Content
- **Unit:** Zod schemas, RBAC rules, deterministic refund/inventory math (`vitest`).
- **Integration (Real Postgres + Redis):** `TEST-SEC-001` cross-tenant RLS isolation (must be 0 leaks), migration up/down, idempotency keys.
- **Contract:** Shopify mock server contract tests + MCP JSON-RPC schema tests.
- **Data Rule:** Synthetic seed fixtures only; zero production PII in test suites.

## Decisions and Why
- Aligned with `ADR-001`..`ADR-008` and `P7-DECISION-LOG.md`.

## Accepted Risks
- None accepted without named owner and expiry in `P3-RISK-REGISTER.md`.

## Assumptions
- `[ASSUMPTION]` Standard MVP scope per `P1`.

## Open Questions
- `TBD - Tech Lead - Phase 02`: Finalize any pending connector rate-limit parameters.

## Change History
| Version | Date | Author | Summary |
|---|---|---|---|
| 1.0.0 | 2026-12-08 | Tech Lead & QA | Initial baseline generated from Prompt Kit. |
