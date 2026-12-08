# S3: Secure SDLC and Security Gates

| Field | Value |
|---|---|
| **Title** | Secure SDLC and Security Gates |
| **Owner** | Security Lead & DevOps Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 07 DevSecOps / S3 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | D3, D8, P4 |

## Purpose
Defines mandatory security gates in CI/CD before merge, staging, and production.

## Content
- **Pre-Merge:** Gitleaks (0 secrets), Semgrep/ESLint security rules, `TEST-SEC-001` (0 RLS leaks).
- **Pre-Prod:** Trivy container scan (0 Critical/High CVEs), Phase 04 `S8` AI red-team suite pass.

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
| 1.0.0 | 2026-12-08 | Security Lead & DevOps Lead | Initial baseline generated from Prompt Kit. |
