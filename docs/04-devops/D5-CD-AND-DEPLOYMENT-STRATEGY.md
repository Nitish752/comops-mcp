# D5: CD and Deployment Strategy

| Field | Value |
|---|---|
| **Title** | CD and Deployment Strategy |
| **Owner** | DevOps Lead & Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 04 DevOps / D5 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | D7, C5, E10 |

## Purpose
Defines staged canary deployment, migration ordering, and AI config release mechanics.

## Content
- **Staging:** Auto-deploy on `main` merge + smoke tests (`/readyz`, MCP `tools/list`).
- **Production:** Manual approval -> DB forward-compatible migrations -> Cloud Run canary `5%` (30m watch) -> `25%` -> `100%`.
- **AI Configs:** Prompts (`G2`) and model configs (`G10`) deploy as versioned repo artifacts alongside code.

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
| 1.0.0 | 2026-12-08 | DevOps Lead & Tech Lead | Initial baseline generated from Prompt Kit. |
