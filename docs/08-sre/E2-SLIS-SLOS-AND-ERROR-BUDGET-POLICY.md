# E2: SLIs, SLOs and Error Budget Policy

| Field | Value |
|---|---|
| **Title** | SLIs, SLOs and Error Budget Policy |
| **Owner** | SRE Lead & Founder |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 08 SRE / E2 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | P4, REQ-REL-001, REQ-REL-002 |

## Purpose
Defines measurable SLIs, 30-day SLO targets (`[ASSUMPTION]` until baseline), and error-budget freeze rules.

## Content
| Journey | SLI | SLO Target (30d) | Error Budget |
|---|---|---|---|
| MCP/API Availability | % non-5xx requests | `99.9%` `[ASSUMPTION]` | `43.2 min/mo` |
| Read-Only MCP Latency | % requests `< 400ms` | `95%` `[ASSUMPTION]` | `5%` |
| RAG/LLM Latency | % requests `< 3.5s` | `95%` `[ASSUMPTION]` | `5%` |
- **Policy:** When 30d error budget is >80% burned, freeze non-reliability feature deploys until stability is restored.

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
| 1.0.0 | 2026-12-08 | SRE Lead & Founder | Initial baseline generated from Prompt Kit. |
