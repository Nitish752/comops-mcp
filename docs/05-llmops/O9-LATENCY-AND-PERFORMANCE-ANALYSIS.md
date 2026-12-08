# O9: Latency and Performance Analysis

| Field | Value |
|---|---|
| **Title** | Latency and Performance Analysis |
| **Owner** | AI Engineer & Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 05 LLMOps / O9 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-REL-002, R10, E8 |

## Purpose
Separates provider-side LLM latency from internal SQL/retrieval latency using OTel span percentiles.

## Content
- Reports p50/p95/p99 per span (`embed_ms`, `sql_rrf_ms`, `llm_ttft_ms`, `llm_total_ms`).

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
