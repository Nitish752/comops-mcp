# C6: Data and Storage Architecture

| Field | Value |
|---|---|
| **Title** | Data and Storage Architecture |
| **Owner** | Cloud Lead & Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C6 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | B4, R3, S6 |

## Purpose
Defines Cloud SQL PostgreSQL 16 (Regional HA), Memorystore Redis, and GCS bucket encryption/retention.

## Content
- **Cloud SQL:** Private IP only, TLS enforced, CMEK/Google-managed encryption at rest, automated daily backups + PITR.
- **GCS (SOP uploads):** Uniform bucket-level access, public access prevention enforced, lifecycle delete on tenant erasure.

## Decisions and Why
- Aligned with `ADR-005` (GCP Cloud Run), `P4-SUCCESS-CRITERIA-AND-RELEASE-GATES.md`, and `P7-DECISION-LOG.md`.

## Accepted Risks
- None accepted without named owner and expiry in `P3-RISK-REGISTER.md`.

## Assumptions
- `[ASSUMPTION]` GitHub + GitHub Actions CI/CD deploying immutable container digests to GCP Cloud Run.

## Open Questions
- `TBD - DevOps/Cloud Lead - Phase 02`: Confirm exact GCP project IDs and Workload Identity Federation pool names.

## Change History
| Version | Date | Author | Summary |
|---|---|---|---|
| 1.0.0 | 2026-12-08 | Cloud Lead & Backend Lead | Initial baseline generated from Prompt Kit. |
