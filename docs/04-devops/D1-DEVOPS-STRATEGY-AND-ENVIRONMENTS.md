# D1: DevOps Strategy and Environments

| Field | Value |
|---|---|
| **Title** | DevOps Strategy and Environments |
| **Owner** | DevOps Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 04 DevOps / D1 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-SEC-005, REQ-REL-001, C2 |

## Purpose
Defines environments, promotion path, delivery targets, and cross-skill DevOps interfaces.

## Content
### 1. Environments
| Env | Purpose | Who Deploys | Data Allowed | Parity Gaps from Prod |
|---|---|---|---|---|
| `local` | Developer workstation (Docker Compose) | Developer | Synthetic fixtures only | Single-node Postgres, mock Shopify |
| `staging` | Pre-prod integration, load & red-team | CI on `main` merge | Synthetic/anonymized only | Smaller Cloud Run max instances |
| `prod` | Live merchant traffic | CI after `D7` approval | Live merchant data | Full HA Cloud SQL + Redis |

### 2. Interface Notes
| Interface | Other Skill | What This Skill Provides | What It Expects |
|---|---|---|---|
| Backend | Skill 01 | CI build/test/migration hooks | `/healthz`, `/readyz`, SQL migrations |
| LLM / RAG | Skills 02 & 03 | Eval gate in CI, config release | Golden sets, pass thresholds |
| Security | Skill 07 | SAST/SCA/secret scan hooks | Gate severity policy (`S3`) |
| Cloud | Skill 06 | Artifact publish & deploy | Cloud Run, WIF IAM, Secret Mgr |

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
