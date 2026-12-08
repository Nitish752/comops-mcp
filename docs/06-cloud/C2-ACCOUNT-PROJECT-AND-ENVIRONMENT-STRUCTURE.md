# C2: Account, Project and Environment Structure

| Field | Value |
|---|---|
| **Title** | Account, Project and Environment Structure |
| **Owner** | Cloud Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C2 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | D1, C3 |

## Purpose
Separates staging and production into distinct GCP projects with mandatory cost/owner tags.

## Content
- Separate GCP projects: `commerceops-staging` and `commerceops-prod` (no shared data; prod data never copied to staging).
- Mandatory labels: `env`, `service`, `owner`, `cost_center`, `data_class`.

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
