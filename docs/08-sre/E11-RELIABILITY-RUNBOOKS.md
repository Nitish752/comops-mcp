# E11: Reliability Runbooks

| Field | Value |
|---|---|
| **Title** | Reliability Runbooks |
| **Owner** | SRE Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 08 SRE / E11 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | E3, E4, O13, C14, D11 |

## Purpose
Actionable step-by-step runbooks for high error rate, latency breach, Shopify outage, DB saturation, and agent runaway.

## Content
- Each runbook follows: **Symptom -> Impact Check -> Immediate Mitigation -> Diagnosis -> Verification -> Escalation**. Tested by a non-author in Phase 04.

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
