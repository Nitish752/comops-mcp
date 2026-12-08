# S1: Security Strategy, Governance and Risk Ownership

| Field | Value |
|---|---|
| **Title** | Security Strategy, Governance and Risk Ownership |
| **Owner** | Security Lead & Founder |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 07 DevSecOps / S1 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | P3, P5, S2, S5 |

## Purpose
Defines protected assets, security governance, risk ownership, and cross-skill interfaces.

## Content
- **Crown Jewels:** Multi-tenant merchant order/customer data, Shopify OAuth tokens, financial refund execution path, SOP knowledge bases.
- **Governance:** Founder/Risk Owner approves residual risk exceptions (always with expiry date). Security docs marked **Restricted**.

### Interface Notes
| Interface | Other Skill | What This Skill Provides | What It Expects |
|---|---|---|---|
| Backend | Skill 01 | Auth/RLS/API security requirements (`S4`) | Server-side RBAC, `FORCE RLS`, audit log |
| LLM / RAG / Agent | Skills 02 & 03 | AI threat controls (`S5`), red-team gates (`S8`) | Delimiters, `L-B` approvals, pre-retrieval ACLs |
| DevOps / Cloud | Skills 04 & 06 | Pipeline scan gates (`S3`), baseline (`C12`) | Gitleaks, Trivy, WIF IAM, Secret Manager |

## Decisions and Why
- Aligned with `07-security-sre.md` Rules 1–13, `P3-RISK-REGISTER.md`, and `ADR-002`/`003`/`007`/`008`.

## Accepted Risks
- None accepted without named owner and expiry date in `P3-RISK-REGISTER.md`.

## Assumptions
- `[ASSUMPTION]` Independent security/PRR review executed before Phase 05 production launch.

## Open Questions
- `TBD - Legal/Security Reviewer - Phase 01`: Confirm applicable privacy/compliance scope (GDPR/CCPA/SOC2) in `S12`.

## Change History
| Version | Date | Author | Summary |
|---|---|---|---|
| 1.0.0 | 2026-12-08 | Security Lead & Founder | Initial baseline generated from Prompt Kit. |
