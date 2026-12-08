# O10: LLMOps Dashboards and Alerts

| Field | Value |
|---|---|
| **Title** | LLMOps Dashboards and Alerts |
| **Owner** | AI Engineer & SRE |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 05 LLMOps / O10 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | E4, O13 |

## Purpose
Defines audience-specific dashboards and actionable LLM alerts with owners and runbooks.

## Content
| Alert | Condition (`[ASSUMPTION]`) | Owner | First Action | Runbook |
|---|---|---|---|---|
| `LLMInvalidOutputSpike` | > 5% invalid JSON over 10m | AI Eng | Check schema/provider status | `O13` |
| `TenantSpendAnomaly` | > 80% daily cap in < 4h | AI Eng / SRE | Check runaway loop; trigger kill switch | `O13` / `A6` |
| `EmptyRetrievalSpike` | > 20% empty retrieval over 15m | AI Eng | Check ingestion/index health | `O13` |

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
| 1.0.0 | 2026-12-08 | AI Engineer & SRE | Initial baseline generated from Prompt Kit. |
