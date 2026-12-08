# R10: RAG Scale, Latency, Cost and Caching

| Field | Value |
|---|---|
| **Title** | RAG Scale, Latency, Cost and Caching |
| **Owner** | AI Engineer & Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 RAG / R10 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-REL-002, G8, C7 |

## Purpose
Budgets per-stage RAG latency and defines tenant-scoped embedding/query caching.

## Content
- **Latency Budget (p95 <= 3.5s):** Query embed `150ms` + Hybrid SQL `80ms` + LLM synthesis `2,800ms` + overhead `470ms`.
- **Caching:** Embedding cache keyed by `sha256(normalized_query)`; never cache retrieved chunks across `tenant_id` or `role_acl`.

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
