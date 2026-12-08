# S6: Data Protection and Privacy Handling

| Field | Value |
|---|---|
| **Title** | Data Protection and Privacy Handling |
| **Owner** | Privacy/Security Reviewer & PO |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 07 DevSecOps / S6 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | REQ-SEC-004, G9, O3, C6 |

## Purpose
Classifies data inventory, minimization, encryption, PII redaction, and erasure workflows.

## Content
- **Data Classes:** `Public` (docs), `Internal` (SKUs, SOPs), `Confidential/PII` (customer orders, emails, addresses), `Restricted` (OAuth tokens, API keys).
- **Minimization & Erasure:** Redact customer PII before OTel/LLM export (`O3`). Tenant offboarding/DSAR triggers cascade delete across Postgres tables, `sop_chunks`, and GCS.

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
| 1.0.0 | 2026-12-08 | Privacy/Security Reviewer & PO | Initial baseline generated from Prompt Kit. |
