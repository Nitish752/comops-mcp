# R11: Content Lifecycle, Re-indexing and Migration

| Field | Value |
|---|---|
| **Title** | Content Lifecycle, Re-indexing and Migration |
| **Owner** | Data Engineer & AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 RAG / R11 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | R3, C8 |

## Purpose
Defines dual-column/dual-index cutover for embedding model changes and index rebuilds.

## Content
- Embedding model upgrades create a new `embedding_v2` column/index, backfill asynchronously, evaluate against `R9`, then swap atomically.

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
| 1.0.0 | 2026-12-08 | Data Engineer & AI Engineer | Initial baseline generated from Prompt Kit. |
