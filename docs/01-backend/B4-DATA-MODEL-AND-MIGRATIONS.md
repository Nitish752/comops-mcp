# B4: Data Model and Migrations Policy

| Field | Value |
|---|---|
| **Title** | Data Model and Migrations Policy |
| **Owner** | Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B4 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-SEC-001, REQ-CORE-004, REQ-RAG-001, ADR-002 |

## Purpose
Defines core multi-tenant PostgreSQL 16 tables, FORCE RLS isolation policy, indexes, and zero-downtime migration rules.

## Content
### 1. Entity Overview (Authoritative SQL in `repo-starter/sql/001_init_rls.sql`)
- `tenants` (`id`, `name`, `plan`, `status`, `created_at`)
- `users` (`id`, `tenant_id`, `email`, `role`, `status`)
- `api_keys` (`id`, `tenant_id`, `key_hash`, `scopes`, `expires_at`)
- `connectors` (`id`, `tenant_id`, `provider`, `encrypted_config_ref`, `status`)
- `sop_documents` & `sop_chunks` (`id`, `tenant_id`, `doc_id`, `role_acl[]`, `content`, `embedding vector(768)`, `tsv tsvector`, `version`, `status`)
- `approval_requests` (`id`, `tenant_id`, `requested_by`, `tool_name`, `args_json`, `status`, `decided_by`, `expires_at`)
- `audit_logs` (`id`, `tenant_id`, `actor_id`, `action`, `resource`, `metadata_json`, `created_at` — append-only, `UPDATE`/`DELETE` revoked).

### 2. Multi-Tenant Isolation (`FORCE ROW LEVEL SECURITY`)
Every tenant-scoped table enables `ALTER TABLE ... ENABLE ROW LEVEL SECURITY; ALTER TABLE ... FORCE ROW LEVEL SECURITY;` with policy `tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid`. Missing setting fails closed (0 rows returned).

### 3. Migration & Rollback Policy
- Versioned forward-only SQL migrations (`expand-and-contract` for zero downtime).
- Destructive column drops happen only in a subsequent release after code no longer references the column.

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
