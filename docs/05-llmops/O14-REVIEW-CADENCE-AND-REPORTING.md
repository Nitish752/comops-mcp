# O14: LLMOps Review Cadence and Reporting

| Field | Value |
|---|---|
| **Title** | LLMOps Review Cadence and Reporting |
| **Owner** | AI Engineer & PO |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 05 LLMOps / O14 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L1 |
| **Handling Level** | Internal |
| **Related IDs** | O5, O7, O8 |

## Purpose
Establishes weekly failure review, monthly cost/drift review, and quarterly judge recalibration.

## Content
- **Weekly:** 30m failure & feedback triage (`O7`). **Monthly:** Cost vs. budget & drift (`O6`, `O8`). **Quarterly:** Judge calibration & `O3` privacy audit.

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
