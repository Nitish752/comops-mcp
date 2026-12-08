# C9: Infrastructure as Code and Change Control

| Field | Value |
|---|---|
| **Title** | Infrastructure as Code and Change Control |
| **Owner** | Cloud Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C9 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | D2, D3, ADR-005 |

## Purpose
Enforces Terraform for all GCP resources with remote encrypted state, PR plan reviews, and drift checks.

## Content
- All GCP infra defined in `infra/terraform/` (`modules/`, `envs/staging`, `envs/prod`). Remote state in versioned GCS bucket with state locking.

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
