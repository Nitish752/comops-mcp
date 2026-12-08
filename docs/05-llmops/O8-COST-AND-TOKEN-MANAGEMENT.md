# O8: Cost and Token Management

| Field | Value |
|---|---|
| **Title** | Cost and Token Management |
| **Owner** | AI Engineer, PO & Finance |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 05 LLMOps / O8 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | MET-COST-001, G8, C11, A6 |

## Purpose
Enforces per-tenant token accounting, spend anomaly alerts, and hard Redis daily budget caps.

## Content
- **Attribution:** Every LLM span tags `tenant_id`, `feature`, `model_id`.
- **Hard Guard:** Redis daily token/spend counter blocks non-critical LLM calls if tenant hits 100% cap (`A6`); alert fires at 80%.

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
| 1.0.0 | 2026-12-08 | AI Engineer, PO & Finance | Initial baseline generated from Prompt Kit. |
