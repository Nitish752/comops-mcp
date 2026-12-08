# B11: Technical Debt Log

| Field | Value |
|---|---|
| **Title** | Technical Debt Log |
| **Owner** | Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B11 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L1 |
| **Handling Level** | Internal |
| **Related IDs** | B1, P3 |

## Purpose
Tracks accepted technical debt items with impact, mitigation, owner, and review date.

## Content
| ID | Item | Why Accepted | Impact | Owner | Review Date |
|---|---|---|---|---|---|
| `TD-001` | Single-region Postgres (`us-central1`) for MVP | Faster MVP delivery (`ADR-005`) | Higher latency for EU/APAC | Tech Lead | Phase 06 |
| `TD-002` | Shopify-only storefront adapter in MVP | Scope focus (`P1`) | Limits non-Shopify merchants | Backend Lead | Phase 06 |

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
