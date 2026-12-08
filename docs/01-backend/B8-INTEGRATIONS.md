# B8: External Integrations Registry

| Field | Value |
|---|---|
| **Title** | External Integrations Registry |
| **Owner** | Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B8 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-CORE-002, E3, S11 |

## Purpose
Defines auth, rate limits, timeouts, retries, and fallback behavior for external APIs.

## Content
| Integration | Auth | Timeout | Retry / Circuit Breaker | Failure Behavior |
|---|---|---|---|---|
| **Shopify Admin API** | OAuth token (Secret Mgr) | 5s | 3x backoff on 429/5xx; CB opens at 50% err/30s | Serve cached read data + stale banner; queue writes |
| **Google Gemini API** | API Key / Vertex IAM | 15s (Flash), 30s (Pro) | 2x backoff; fallback Flash <-> Pro | Return graceful error; deterministic MCP tools stay up |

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
| 1.0.0 | 2026-12-08 | Backend Lead | Initial baseline generated from Prompt Kit. |
