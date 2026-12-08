# R2: Knowledge Base and Source Governance

| Field | Value |
|---|---|
| **Title** | Knowledge Base and Source Governance |
| **Owner** | Content Owner & Data Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 RAG / R2 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-RAG-001, R7 |

## Purpose
Inventories indexed knowledge sources, lifecycle states, and conflict authority rules.

## Content
- **Sources:** Merchant SOPs (Markdown/PDF), Return/Refund Policies, Shipping SLAs, Product Catalog Specs.
- **Excluded:** Raw customer PII tickets, payment logs, unapproved draft policies.
- **Lifecycle:** `draft` -> `active` -> `superseded` -> `archived` (only `active` chunks are retrieved).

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
| 1.0.0 | 2026-12-08 | Content Owner & Data Engineer | Initial baseline generated from Prompt Kit. |
