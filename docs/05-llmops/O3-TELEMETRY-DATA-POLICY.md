# O3: Telemetry Data Policy (PII, Retention, Access)

| Field | Value |
|---|---|
| **Title** | Telemetry Data Policy (PII, Retention, Access) |
| **Owner** | Tech Lead & Security Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 05 LLMOps / O3 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | REQ-SEC-004, S6, G9 |

## Purpose
Governs PII redaction before trace export, retention windows, and RBAC on trace viewers.

## Content
- **Redaction:** Middleware strips emails, phone numbers, street addresses, and tokens BEFORE OTel span export.
- **Retention:** 30 days hot traces, 90 days aggregated metrics (`[ASSUMPTION]` pending legal confirmation).
- **Access:** Restricted to on-call engineers & security; tenant erasure requests purge matching `tenant_id` traces.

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
| 1.0.0 | 2026-12-08 | Tech Lead & Security Reviewer | Initial baseline generated from Prompt Kit. |
