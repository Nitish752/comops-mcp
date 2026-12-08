# C3: Cloud Identity and Access Design (IAM)

| Field | Value |
|---|---|
| **Title** | Cloud Identity and Access Design (IAM) |
| **Owner** | Cloud Lead & Security Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C3 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | REQ-SEC-002, D3, S4 |

## Purpose
Enforces least-privilege Workload Identity Federation for CI/CD and dedicated service accounts per Cloud Run service.

## Content
- Zero long-lived JSON service-account keys. GitHub Actions authenticates via OIDC Workload Identity Federation (`WIF`).
- API service account has read-only access to runtime secrets; migration job has schema-altering role only during deploy.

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
| 1.0.0 | 2026-12-08 | Cloud Lead & Security Reviewer | Initial baseline generated from Prompt Kit. |
