# E6: Incident Management Process

| Field | Value |
|---|---|
| **Title** | Incident Management Process |
| **Owner** | SRE Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 08 SRE / E6 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | S10, O13, E7 |

## Purpose
Establishes mitigation-first incident lifecycle (Declare -> Mitigate/Rollback/Kill-Switch -> Communicate -> Postmortem).

## Content
- **Mitigation First:** Restore service (rollback `D7`, kill switch `A6`, fallback `E3`) BEFORE deep root-cause debugging.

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
| 1.0.0 | 2026-12-08 | SRE Lead | Initial baseline generated from Prompt Kit. |
