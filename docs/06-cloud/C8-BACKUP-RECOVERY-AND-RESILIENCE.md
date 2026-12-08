# C8: Backup, Recovery and Resilience

| Field | Value |
|---|---|
| **Title** | Backup, Recovery and Resilience |
| **Owner** | Cloud Lead & SRE |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C8 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-REL-003, E9, D11 |

## Purpose
Defines RPO <= 15m, RTO <= 60m, cross-region backup storage, and mandatory Phase 04 restore drill.

## Content
- **Cloud SQL:** Point-in-Time Recovery (PITR) enabled + daily cross-region snapshots (30-day retention).
- **Restore Verification:** `[UNVERIFIED]` until Phase 04 Game Day (`MS-04-02`) restores a snapshot into staging and records duration.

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
| 1.0.0 | 2026-12-08 | Cloud Lead & SRE | Initial baseline generated from Prompt Kit. |
