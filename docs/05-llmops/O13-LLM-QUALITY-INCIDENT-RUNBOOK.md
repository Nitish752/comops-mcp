# O13: LLM Quality Incident Runbook

| Field | Value |
|---|---|
| **Title** | LLM Quality Incident Runbook |
| **Owner** | AI Engineer & SRE |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 05 LLMOps / O13 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | O10, A6, E6 |

## Purpose
Provides immediate diagnosis and mitigation steps for quality regressions, provider outages, and runaway spend.

## Content
- **Runaway Spend / Loop:** Activate per-tool or global kill switch (`POST /v1/admin/kill-switch`), inspect `trace_id` spans, tighten Redis cap.
- **Provider Outage / Bad Model Update:** Switch `config/models.json` to fallback model (`G5`) or degrade AI routes to deterministic read-only.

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
