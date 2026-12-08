# R1: RAG Strategy and Scope

| Field | Value |
|---|---|
| **Title** | RAG Strategy and Scope |
| **Owner** | Product Owner & AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 RAG / R1 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-RAG-001..004, R7, R8, R9 |

## Purpose
Justifies scoped RAG over merchant SOPs and catalogs and defines cross-skill interfaces.

## Content
### 1. Why RAG vs. Plain Search or Fine-Tuning
Merchant return/shipping/warranty policies vary per tenant and change weekly. Plain keyword search misses semantic phrasing; fine-tuning cannot enforce per-user `role_acl` or instant policy updates.

### 2. Interface Notes
| Interface | Other Skill | What This Skill Provides | What It Expects |
|---|---|---|---|
| Backend | Skill 01 | Ingestion jobs, `sop_chunks` query API | `FORCE RLS` tenant isolation, BullMQ |
| LLM | Skill 02 | Grounded context chunks + citation IDs | Prompt registry (`G2`), refusal rules (`G7`) |
| Security | Skill 07 | Pre-retrieval ACLs (`R8`), leakage tests | Threat model (`S5`) |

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
| 1.0.0 | 2026-12-08 | Product Owner & AI Engineer | Initial baseline generated from Prompt Kit. |
