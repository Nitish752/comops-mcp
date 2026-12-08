# D12: Delivery Metrics (DORA)

| Field | Value |
|---|---|
| **Title** | Delivery Metrics (DORA) |
| **Owner** | DevOps Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 04 DevOps / D12 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L1 |
| **Handling Level** | Internal |
| **Related IDs** | P4, D7 |

## Purpose
Tracks DORA metrics (deploy frequency, lead time, CFR, MTTR) starting Phase 05/06.

## Content
- Targets (`[ASSUMPTION]`): Weekly+ deploys, Change Failure Rate `< 10%`, MTTR `< 60m`. Never used to rank individuals.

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
| 1.0.0 | 2026-12-08 | DevOps Lead | Initial baseline generated from Prompt Kit. |
