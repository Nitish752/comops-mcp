# C5: Compute and Hosting Architecture

| Field | Value |
|---|---|
| **Title** | Compute and Hosting Architecture |
| **Owner** | Cloud Lead & Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C5 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | ADR-005, B1, B7 |

## Purpose
Specifies stateless Cloud Run services for API/MCP and dedicated worker instances for BullMQ.

## Content
- `commerceops-api`: Cloud Run (`min=1` in prod to avoid cold start, `max=20` `[ASSUMPTION]`, 1 vCPU / 1GiB).
- `commerceops-worker`: Cloud Run worker / Always-on container for BullMQ queues.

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
| 1.0.0 | 2026-12-08 | Cloud Lead & Tech Lead | Initial baseline generated from Prompt Kit. |
