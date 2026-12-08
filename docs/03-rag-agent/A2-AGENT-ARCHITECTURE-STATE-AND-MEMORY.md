# A2: Agent Architecture, State and Memory

| Field | Value |
|---|---|
| **Title** | Agent Architecture, State and Memory |
| **Owner** | AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 Agent / A2 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | A1, A6, B7 |

## Purpose
Documents the bounded MCP/agent execution loop, checkpointing for L-B approvals, and stateless memory rules.

## Content
- **Loop:** `Plan -> Validate Schema -> Check Kill Switch & Limits -> Execute (L-A) or Pause & Queue (L-B) -> Observe -> Stop`.
- **State:** `L-B` paused tool calls persist in `approval_requests` (Postgres) with `15m`–`24h` TTL; idempotency key prevents duplicate execution on resume.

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
| 1.0.0 | 2026-12-08 | AI Engineer | Initial baseline generated from Prompt Kit. |
