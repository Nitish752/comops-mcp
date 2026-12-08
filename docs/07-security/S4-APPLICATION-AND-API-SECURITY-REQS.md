# S4: Application and API Security Requirements

| Field | Value |
|---|---|
| **Title** | Application and API Security Requirements |
| **Owner** | Security Lead & Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 07 DevSecOps / S4 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | REQ-SEC-001, REQ-SEC-002, B3, B5 |

## Purpose
Testable OWASP API Security Top 10 (2023) requirements for REST and MCP endpoints.

## Content
- Server-side RBAC + object-level `tenant_id` check on every endpoint (`B5`).
- Strict Zod schema validation; reject unknown fields; parameterized SQL only (`pg`).
- Security headers (`Helmet`: HSTS, `nosniff`, strict CORS allow-list); HMAC signature verification on Shopify webhooks.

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
| 1.0.0 | 2026-12-08 | Security Lead & Backend Lead | Initial baseline generated from Prompt Kit. |
