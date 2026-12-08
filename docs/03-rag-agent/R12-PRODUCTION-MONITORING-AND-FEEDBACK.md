# R12: RAG Production Monitoring and Feedback Loop

| Field | Value |
|---|---|
| **Title** | RAG Production Monitoring and Feedback Loop |
| **Owner** | AI Engineer & Product Owner |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 RAG / R12 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | O6, O7, O10 |

## Purpose
Tracks online RAG health signals (empty-retrieval rate, abstention rate, thumbs-down) and weekly failure triage.

## Content
- Signals emitted to OTel/LLMOps: `rag.empty_retrieval_rate`, `rag.abstention_rate`, `rag.user_feedback`. Weekly review converts failures into `R9` golden cases.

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
| 1.0.0 | 2026-12-08 | AI Engineer & Product Owner | Initial baseline generated from Prompt Kit. |
