# S5: AI System Security (OWASP LLM Top 10)

| Field | Value |
|---|---|
| **Title** | AI System Security (OWASP LLM Top 10) |
| **Owner** | Security Lead & AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 07 DevSecOps / S5 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | REQ-SEC-003, RISK-002, A5, G7 |

## Purpose
Architectural controls for prompt injection, data leakage, excessive agency, and denial of wallet.

## Content
- **Rule:** Prompt wording is NEVER a security control. All defenses are architectural:
  1. `LLM01 Prompt Injection:` `<untrusted_data>` delimiters + `L-B` human approval for writes (`A4`).
  2. `LLM02/06 Sensitive Info Disclosure:` Pre-LLM PII redaction (`O3`) + `FORCE RLS` (`R8`).
  3. `LLM08 Excessive Agency:` End-user RBAC inheritance + Zod parameter bounds + Redis kill switch (`A6`).
  4. `LLM04/10 Denial of Wallet:` Per-tenant daily spend cap (`O8`) + max 10 steps (`A6`).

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
| 1.0.0 | 2026-12-08 | Security Lead & AI Engineer | Initial baseline generated from Prompt Kit. |
