# O2: Tracing and Telemetry Design

| Field | Value |
|---|---|
| **Title** | Tracing and Telemetry Design |
| **Owner** | AI Engineer & Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 05 LLMOps / O2 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | O3, O4, B6 |

## Purpose
Defines OpenTelemetry span structure, required version/cost fields, and sampling policy.

## Content
- **Required Trace Fields:** `trace_id`, `tenant_id`, `pseudonymous_user_id`, `release_version`, `prompt_id_version`, `model_id`, `chunk_cfg_version`, `tokens_in`, `tokens_out`, `latency_ms`, `cost_usd_est`, `outcome_status`, `cited_chunk_ids`.
- **Sampling:** 100% of errors, `L-B` approvals, and canary traffic; 10% of normal read traffic (`[ASSUMPTION]`).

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
| 1.0.0 | 2026-12-08 | AI Engineer & Backend Lead | Initial baseline generated from Prompt Kit. |
