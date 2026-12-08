# R9: RAG Evaluation Specification

| Field | Value |
|---|---|
| **Title** | RAG Evaluation Specification |
| **Owner** | AI Engineer & Independent Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 RAG / R9 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | P4, G6, O5 |

## Purpose
Defines the RAG golden set, separate retrieval/generation metrics, baseline report format, and experiment log.

## Content
- **Golden Set (`evals/rag_golden_v1.jsonl`):** 60+ expert-verified queries across slices: `policy_qa`, `exact_sku`, `multi_clause`, `unanswerable`, `injection_attempt`.
- **Retrieval Metrics:** `Recall@10 >= 90%`, `MRR >= 0.75`.
- **Generation Metrics:** `Faithfulness >= 95%`, `Citation Accuracy >= 95%`, `False Abstention <= 5%`.
- **Rule:** Record naive baseline first in Phase 03; log one change per experiment row.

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
| 1.0.0 | 2026-12-08 | AI Engineer & Independent Reviewer | Initial baseline generated from Prompt Kit. |
