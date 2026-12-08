# B6: Backend Engineering Standards

| Field | Value |
|---|---|
| **Title** | Backend Engineering Standards |
| **Owner** | Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B6 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | D2, D9, S3 |

## Purpose
Defines repository layering, structured logging, error mapping, dependency pinning, and Definition of Done.

## Content
- **Layering:** `routes/mcp` -> `services` -> `repositories` -> `db`. Routes never execute raw SQL.
- **Logging:** Pino JSON logs with `request_id`, `tenant_id` (UUID), `trace_id`; PII fields redacted (`S6`).
- **Config:** Validated at boot via Zod (`src/config.ts`); fail-fast on missing required env vars.
- **DoD:** Unit + integration tests pass, RLS test passes, OpenAPI updated, no `any` types.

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
| 1.0.0 | 2026-12-08 | Tech Lead | Initial baseline generated from Prompt Kit. |
