# D2: Source Control and Branching

| Field | Value |
|---|---|
| **Title** | Source Control and Branching |
| **Owner** | Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 04 DevOps / D2 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | D3, S3 |

## Purpose
Defines monorepo layout, trunk-based branching, PR rules, and accidental secret leak response.

## Content
- **Model:** Trunk-based (`main` protected; short-lived `feat/*`, `fix/*` branches).
- **Branch Protection:** Require 1 approving review (non-author for security/migrations), all CI checks green, linear history.
- **Accidental Secret Commit:** Revoke & rotate immediately (`D6`, `S10`), then purge git history.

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
| 1.0.0 | 2026-12-08 | Tech Lead | Initial baseline generated from Prompt Kit. |
