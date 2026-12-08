# S2: System Threat Model (STRIDE + Trust Boundaries)

| Field | Value |
|---|---|
| **Title** | System Threat Model (STRIDE + Trust Boundaries) |
| **Owner** | Security Lead & Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 07 DevSecOps / S2 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | RISK-001..008, S5, B5 |

## Purpose
Models trust boundaries and STRIDE threats with controls, owners, and verification tests.

## Content
```mermaid
flowchart LR
  U[External User / MCP Client] -->|Boundary 1: TLS + OAuth 2.1| API[API/MCP Server]
  API -->|Boundary 2: FORCE RLS| DB[(Postgres + pgvector)]
  API -->|Boundary 3: Redacted Context| LLM[Gemini API]
  API -->|Boundary 4: Tenant OAuth| SHOP[Shopify API]
```
| Threat ID | Category | Threat | Control | Test |
|---|---|---|---|---|
| `THREAT-001` | Info Disclosure | Cross-tenant SQL/vector read (`RISK-001`) | `FORCE RLS` + `role_acl` pre-filter | `TEST-SEC-001` |
| `THREAT-002` | Tampering / Elevation | Indirect prompt injection triggers refund (`RISK-002`) | `L-B` human approval + Zod allow-list | `TEST-AI-002` |
| `THREAT-003` | Repudiation | Disputed refund/admin action | Append-only `audit_logs` (`A8`) | `TEST-SEC-001` |
| `THREAT-004` | DoS / Wallet | Runaway agent loop (`RISK-004`) | Max steps=10, Redis spend cap, kill switch | `TEST-LLM-004` |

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
| 1.0.0 | 2026-12-08 | Security Lead & Tech Lead | Initial baseline generated from Prompt Kit. |
