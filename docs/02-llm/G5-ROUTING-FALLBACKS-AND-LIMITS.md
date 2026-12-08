# G5: Routing, Fallbacks and Limits

| Field | Value |
|---|---|
| **Title** | Routing, Fallbacks and Limits |
| **Owner** | AI Engineer & Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 02 LLM / G5 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-AGT-003, REQ-REL-001, E3 |

## Purpose
Defines model routing, provider fallback chains, circuit breakers, and cost-runaway limits.

## Content
- **Fallback Chain:** `gemini-2.5-flash` (timeout 15s, 2 retries) -> `gemini-2.5-pro` (timeout 30s) -> Graceful degradation (deterministic MCP tools remain operational; AI synthesis returns `SERVICE_DEGRADED` with manual SOP link).
- **Hard Limits:** Max output tokens `1,024`; per-tenant rate limit `60 LLM req/min`; per-tenant daily spend cap enforced in Redis (`O8`).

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
| 1.0.0 | 2026-12-08 | AI Engineer & Backend Lead | Initial baseline generated from Prompt Kit. |
