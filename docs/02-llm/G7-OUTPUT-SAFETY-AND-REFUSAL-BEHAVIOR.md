# G7: Output Safety and Refusal Behavior

| Field | Value |
|---|---|
| **Title** | Output Safety and Refusal Behavior |
| **Owner** | AI Engineer & Security Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 02 LLM / G7 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-SEC-003, S5, R7 |

## Purpose
Defines forbidden outputs, refusal/escalation templates, and red-team verification requirements.

## Content
- **Forbidden Outputs:** Unverified financial promises, cross-tenant data, raw PII echo, system prompt disclosure, ungrounded policy claims.
- **Refusal Wording:** *"I cannot verify that from your store's approved policies or live order data. Please review this with a store manager."*
- **Red-Team Gate:** Tested in Phase 04 (`S8`) for prompt injection, jailbreak, and PII leakage.

## Decisions and Why
- Aligned with `ADR-001`..`ADR-008` and `P7-DECISION-LOG.md`.

## Accepted Risks
- None accepted without named owner and expiry in `P3-RISK-REGISTER.md`.

## Assumptions
- `[ASSUMPTION]` Standard MVP scope per `P1`.

## Open Questions
- `TBD - Tech Lead - Phase 02`: Finalize any pending connector rate-limit parameters.

## Change History
| Version | Date | Author | Summary |
|---|---|---|---|
| 1.0.0 | 2026-12-08 | AI Engineer & Security Reviewer | Initial baseline generated from Prompt Kit. |
