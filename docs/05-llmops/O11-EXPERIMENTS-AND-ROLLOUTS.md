# O11: Experiments and Rollouts (Shadow & Canary)

| Field | Value |
|---|---|
| **Title** | Experiments and Rollouts (Shadow & Canary) |
| **Owner** | AI Engineer & PO |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 05 LLMOps / O11 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | D5, G10 |

## Purpose
Enforces one-change-at-a-time shadow and canary experiments with safety/cost guardrails.

## Content
- All prompt/model changes pass offline eval (`G6`/`R9`) -> shadow mode -> 10% canary before 100% rollout.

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
| 1.0.0 | 2026-12-08 | AI Engineer & PO | Initial baseline generated from Prompt Kit. |
