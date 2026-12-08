# C14: Cloud Operations Runbook

| Field | Value |
|---|---|
| **Title** | Cloud Operations Runbook |
| **Owner** | Cloud Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C14 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | C8, E6, D11 |

## Purpose
Provides step-by-step cloud recovery procedures for DB failover, quota exhaustion, restore from backup, and credential compromise.

## Content
- Covers: Cloud SQL failover/PITR restore, Cloud NAT/egress block, Secret Manager emergency rotation, Terraform drift reconciliation.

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
| 1.0.0 | 2026-12-08 | Cloud Lead | Initial baseline generated from Prompt Kit. |
