# S11: Third-Party and Vendor Risk Register

| Field | Value |
|---|---|
| **Title** | Third-Party and Vendor Risk Register |
| **Owner** | Tech Lead & Legal |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 07 DevSecOps / S11 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Restricted |
| **Related IDs** | G9, B8, C1 |

## Purpose
Tracks security/privacy posture of GCP, Google Gemini/Vertex AI, Shopify, and GitHub.

## Content
| Vendor | Purpose | Data Shared | Terms Status | Fallback / Exit |
|---|---|---|---|---|
| **GCP** | Compute, DB, Redis | All app data | `[UNVERIFIED]` DPA check | Portable Docker + Postgres |
| **Google Gemini** | LLM + Embeddings | Redacted SOPs/queries | `[UNVERIFIED]` ZDR check | `LLMGateway` abstraction (`ADR-004`) |
| **Shopify** | Storefront API | Order/Inventory sync | Merchant OAuth | Adapter pattern (`B8`) |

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
| 1.0.0 | 2026-12-08 | Tech Lead & Legal | Initial baseline generated from Prompt Kit. |
