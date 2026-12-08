# D4: Containerization and Build Artifacts

| Field | Value |
|---|---|
| **Title** | Containerization and Build Artifacts |
| **Owner** | DevOps Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 04 DevOps / D4 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | S7, repo-starter/Dockerfile |

## Purpose
Enforces multi-stage non-root Docker builds, pinned base images, and immutable SHA-256 digest deployments.

## Content
- Multi-stage `node:22-slim` build (`repo-starter/Dockerfile`), non-root `node` user, `npm ci --omit=dev`.
- Production deploys strictly by immutable `@sha256:...` digest, never `:latest`.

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
