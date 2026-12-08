# D7: Release Management and Rollback

| Field | Value |
|---|---|
| **Title** | Release Management and Rollback |
| **Owner** | Release Manager / Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 04 DevOps / D7 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | P4, P9, E10, D11 |

## Purpose
Defines SemVer tagging, release checklist, and <5m Cloud Run revision rollback procedure.

## Content
- **Rollback:** Shift 100% Cloud Run traffic to previous known-good revision digest (`gcloud run services update-traffic`, `< 2 min` `[UNVERIFIED]` until Phase 04 drill).
- **Non-Reversible Migrations:** Never drop columns in the same release; rollback code remains compatible with expanded schema.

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
| 1.0.0 | 2026-12-08 | Release Manager / Tech Lead | Initial baseline generated from Prompt Kit. |
