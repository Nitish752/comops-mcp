# O5: Online Evaluation and Regression Detection

| Field | Value |
|---|---|
| **Title** | Online Evaluation and Regression Detection |
| **Owner** | AI Engineer & Independent Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 05 LLMOps / O5 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | G6, R9, A7 |

## Purpose
Defines sampled production scoring and scheduled canary prompts to detect silent model/data regressions.

## Content
- Daily replay of 20 canary queries + 5% random production trace scoring via calibrated judge (`G6`) + weekly human review.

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
| 1.0.0 | 2026-12-08 | AI Engineer & Independent Reviewer | Initial baseline generated from Prompt Kit. |
