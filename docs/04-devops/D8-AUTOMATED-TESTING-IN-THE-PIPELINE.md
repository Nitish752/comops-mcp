# D8: Automated Testing in the Pipeline

| Field | Value |
|---|---|
| **Title** | Automated Testing in the Pipeline |
| **Owner** | Tech Lead & QA |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 04 DevOps / D8 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | B9, G6, R9, A7 |

## Purpose
Maps test suites to CI stages and enforces zero-tolerance flaky test quarantine.

## Content
- **PR Gate:** Unit + RLS isolation (`TEST-SEC-001` with Postgres service container) + Gitleaks + Trivy.
- **Nightly / Pre-Release:** Full `G6`/`R9`/`A7` eval suites + k6 smoke load test.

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
| 1.0.0 | 2026-12-08 | Tech Lead & QA | Initial baseline generated from Prompt Kit. |
