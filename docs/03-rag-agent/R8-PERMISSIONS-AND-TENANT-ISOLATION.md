# R8: Retrieval Permissions and Tenant Isolation

| Field | Value |
|---|---|
| **Title** | Retrieval Permissions and Tenant Isolation |
| **Owner** | Tech Lead & Security Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 RAG / R8 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | REQ-RAG-002, REQ-SEC-001, B4, S8 |

## Purpose
Enforces pre-retrieval tenant and role ACLs and requires 0 cross-tenant leakage in CI/Phase 04 tests.

## Content
- **Pre-Filter Rule:** `tenant_id` (`FORCE RLS`) and `role_acl` filter MUST execute inside PostgreSQL BEFORE vector similarity ranking or LLM context packing.
- **Leakage Test (`TEST-SEC-001`):** Automated suite queries Tenant A's restricted SOPs using Tenant B's token and low-privilege roles; pass criterion = **0 rows leaked**.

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
| 1.0.0 | 2026-12-08 | Tech Lead & Security Reviewer | Initial baseline generated from Prompt Kit. |
