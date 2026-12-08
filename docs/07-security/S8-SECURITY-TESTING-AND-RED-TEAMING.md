# S8: Security Testing and AI Red-Teaming

| Field | Value |
|---|---|
| **Title** | Security Testing and AI Red-Teaming |
| **Owner** | Security Lead (Independent Tester) |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 07 DevSecOps / S8 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | MET-SEC-001, MS-04-01, A5, R8 |

## Purpose
Defines automated isolation tests, DAST, and Phase 04 AI red-team test suites.

## Content
- **Cross-Tenant Suite (`TEST-SEC-001`):** 0% leakage across SQL, Redis, and RAG endpoints.
- **AI Red-Team (`TEST-AI-002`):** Indirect injection in Shopify order notes & SOP PDFs, tool-parameter tampering, system-prompt extraction, and spend-cap bypass attempts.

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
| 1.0.0 | 2026-12-08 | Security Lead (Independent Tester) | Initial baseline generated from Prompt Kit. |
