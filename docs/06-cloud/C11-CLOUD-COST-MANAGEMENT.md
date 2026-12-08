# C11: Cloud Cost Management

| Field | Value |
|---|---|
| **Title** | Cloud Cost Management |
| **Owner** | Cloud Lead, PO & Finance |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C11 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | DEC-006, O8 |

## Purpose
Establishes monthly cloud budget alerts (50%/80%/100%) and idle non-prod shutdowns.

## Content
- `[ASSUMPTION]` MVP monthly infra budget target `$500/mo` (exact GCP pricing `[UNVERIFIED]` until calculator check in Phase 02). Billing alerts routed to Founder + Cloud Lead.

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
| 1.0.0 | 2026-12-08 | Cloud Lead, PO & Finance | Initial baseline generated from Prompt Kit. |
