# B7: Background Jobs and Queues

| Field | Value |
|---|---|
| **Title** | Background Jobs and Queues |
| **Owner** | Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B7 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-CORE-005, REQ-RAG-001, ADR-005 |

## Purpose
Documents BullMQ job catalog, retries, idempotency, dead-letter queues, and replay procedures.

## Content
| Job Name | Trigger | Concurrency | Retry / Backoff | DLQ & Replay |
|---|---|---|---|---|
| `shopify.webhook.sync` | Storefront webhook | 10/tenant | 5x exponential (2s..60s) | `dlq:webhook` + admin replay CLI |
| `rag.sop.ingest` | SOP upload/update | 4/tenant | 3x exponential | `dlq:ingest` + idempotent content-hash |
| `approval.expire` | Cron (every 1m) | 1 | 3x fixed (5s) | Marks expired `L-B` approvals safely |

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
