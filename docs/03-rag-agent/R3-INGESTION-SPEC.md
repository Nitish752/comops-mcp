# R3: Ingestion Pipeline Specification

| Field | Value |
|---|---|
| **Title** | Ingestion Pipeline Specification |
| **Owner** | Data Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 RAG / R3 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-RAG-001, B7 |

## Purpose
Defines parsing, cleaning, metadata schema, idempotency, and tombstone deletion for SOP ingestion.

## Content
- **Metadata Schema:** `tenant_id`, `doc_id`, `source_type`, `version`, `status`, `effective_date`, `role_acl[]`, `section_path`, `content_hash`.
- **Idempotency & Deletion:** Re-ingesting identical `content_hash` is a no-op; deleting a document marks chunks `archived` and purges vectors within 60s.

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
| 1.0.0 | 2026-12-08 | Data Engineer | Initial baseline generated from Prompt Kit. |
