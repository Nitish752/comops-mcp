# C7: Scaling, Quotas and Capacity

| Field | Value |
|---|---|
| **Title** | Scaling, Quotas and Capacity |
| **Owner** | Cloud Lead & SRE |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C7 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | E8, O8 |

## Purpose
Sets autoscaling max-instance cost guards and tracks cloud/LLM provider quotas.

## Content
- Cloud Run `max-instances=20` acts as hard compute cost guard; Cloud SQL connection pooling via `pg` pool (`max=20/instance`). Quotas `[UNVERIFIED]` until GCP project provisioned.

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
