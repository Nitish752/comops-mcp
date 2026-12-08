# E5: On-Call and Escalation Policy

| Field | Value |
|---|---|
| **Title** | On-Call and Escalation Policy |
| **Owner** | SRE Lead & Engineering Mgr |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 08 SRE / E5 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | P5, E6, S10 |

## Purpose
Defines honest small-team coverage (business hours + Sev-1 escalation) without unsustainable 24x7 promises.

## Content
- `[ASSUMPTION]` MVP team (1–2 engineers) covers business hours + automated Cloud Run/kill-switch self-healing; Sev-1 pages primary on-call -> Tech Lead -> Founder.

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
| 1.0.0 | 2026-12-08 | SRE Lead & Engineering Mgr | Initial baseline generated from Prompt Kit. |
