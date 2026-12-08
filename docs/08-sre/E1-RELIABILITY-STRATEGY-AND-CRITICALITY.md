# E1: Reliability Strategy and Service Criticality

| Field | Value |
|---|---|
| **Title** | Reliability Strategy and Service Criticality |
| **Owner** | SRE Lead & PO |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 08 SRE / E1 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-REL-001..003, B1 |

## Purpose
Ranks user journeys by business criticality and defines SRE cross-skill interfaces.

## Content
- **Tier-1 Critical Journeys:** MCP Auth & `L-A` Order/Inventory Reads, `L-B` Approval Queue & Kill Switch.
- **Tier-2 Journeys:** RAG SOP Q&A (degrades gracefully to manual SOP search), Async Webhook Sync.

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
| 1.0.0 | 2026-12-08 | SRE Lead & PO | Initial baseline generated from Prompt Kit. |
