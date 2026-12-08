# D3: CI Pipeline Specification

| Field | Value |
|---|---|
| **Title** | CI Pipeline Specification |
| **Owner** | DevOps Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 04 DevOps / D3 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-SEC-005, S3, D8, repo-starter/.github/workflows/ci.yml |

## Purpose
Defines CI stages, blocking gates, and AI evaluation hooks; authoritative workflow lives in `.github/workflows/ci.yml`.

## Content
```mermaid
flowchart LR
  A[Lint & Typecheck] --> B[Gitleaks Secret Scan]
  B --> C[Unit & RLS Isolation Tests]
  C --> D[OpenAPI & Schema Check]
  D --> E[AI/RAG Eval Gate]
  E --> F[Docker Build & Trivy Scan]
```
- **Target Duration:** `< 8 min` per PR (`[ASSUMPTION]`).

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
