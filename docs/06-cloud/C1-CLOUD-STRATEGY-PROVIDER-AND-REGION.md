# C1: Cloud Strategy, Provider and Region Decision

| Field | Value |
|---|---|
| **Title** | Cloud Strategy, Provider and Region Decision |
| **Owner** | Tech Lead & Cloud Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C1 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | ADR-005, REQ-REL-001, REQ-REL-003 |

## Purpose
Documents GCP provider/region selection, managed-services preference, and cross-skill Cloud interfaces.

## Content
- **Provider & Region:** GCP `us-central1` (`[ASSUMPTION]`, `DEC-004` pending Founder residency confirmation; `asia-south1` or `europe-west1` available if regional residency mandated).
- **Managed Default:** Cloud Run + Cloud SQL (Postgres 16) + Memorystore Redis + Secret Manager.

### Interface Notes
| Interface | Other Skill | What This Skill Provides | What It Expects |
|---|---|---|---|
| Backend | Skill 01 | Managed Postgres, Redis, private VPC | Connection pool sizing, health checks |
| DevOps | Skill 04 | Artifact Registry, WIF deploy identity | Terraform PRs, immutable digests |
| Security | Skill 07 | Cloud Armor WAF, VPC egress rules, audit logs | Threat model (`S2`), compliance scope |
| SRE | Skill 08 | Cloud Monitoring metrics, backups (`C8`) | SLOs (`E2`), DR drill schedule (`E9`) |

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
| 1.0.0 | 2026-12-08 | Tech Lead & Cloud Lead | Initial baseline generated from Prompt Kit. |
