# D11: DevOps Runbook

| Field | Value |
|---|---|
| **Title** | DevOps Runbook |
| **Owner** | DevOps Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 04 DevOps / D11 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | D7, E6, C14 |

## Purpose
Step-by-step recovery procedures for failed builds, bad deployments, failed migrations, and leaked secrets.

## Content
| Scenario | Symptom | First Check | Fix / Mitigation |
|---|---|---|---|
| **Bad Prod Release** | 5xx spike after deploy | Cloud Run revision logs | Rollback traffic to previous revision (`D7`) |
| **Failed DB Migration** | CI deploy aborts on SQL | Migration job logs | Fix forward or restore pre-migration snapshot (`C8`) |
| **Secret Leak in Git** | Gitleaks alert | Affected commit/key | Revoke/rotate key in Secret Mgr FIRST, then scrub |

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
| 1.0.0 | 2026-12-08 | DevOps Lead | Initial baseline generated from Prompt Kit. |
