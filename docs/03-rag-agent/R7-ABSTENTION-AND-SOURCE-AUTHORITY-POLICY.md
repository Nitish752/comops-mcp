# R7: Abstention and Source Authority Policy

| Field | Value |
|---|---|
| **Title** | Abstention and Source Authority Policy |
| **Owner** | Product Owner & AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 RAG / R7 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-RAG-003, G7, R9 |

## Purpose
Defines abstention triggers, source conflict resolution, and threshold tuning rules.

## Content
- **Abstain Triggers:** Top RRF score `< threshold` (`[UNVERIFIED]` until tuned in Phase 03), 0 retrieved chunks, or unresolved conflict between two `active` policies.
- **Source Authority:** Newer `effective_date` wins; `Merchant Admin Policy` overrides `General FAQ`.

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
