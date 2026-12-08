# E9: Resilience Testing and Recovery Drills

| Field | Value |
|---|---|
| **Title** | Resilience Testing and Recovery Drills |
| **Owner** | SRE Lead & Cloud Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 08 SRE / E9 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | C8, D7, MS-04-02 |

## Purpose
Catalogs Phase 04 Game Day drills: Cloud SQL PITR restore, migration rollback, Gemini outage fallback, and kill-switch activation.

## Content
- All drills run in `staging` first with stop conditions and dated results tables.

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
| 1.0.0 | 2026-12-08 | SRE Lead & Cloud Lead | Initial baseline generated from Prompt Kit. |
