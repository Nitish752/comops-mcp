# A5: Agent Safety and Misuse Handling

| Field | Value |
|---|---|
| **Title** | Agent Safety and Misuse Handling |
| **Owner** | Security Reviewer & AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 Agent / A5 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | REQ-SEC-003, S5, S8 |

## Purpose
Addresses indirect prompt injection, confused-deputy, data exfiltration, and red-team testing.

## Content
- **Controls:** Untrusted data delimiters (`G2`), strict Zod allow-lists (`A3`), `L-B` approval gate (`A4`), outbound egress allow-list (`C4` — only Shopify & Gemini endpoints).
- **Red-Team Gate:** Phase 04 `S8` tests indirect injection embedded in mock Shopify order notes and SOP docs.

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
| 1.0.0 | 2026-12-08 | Security Reviewer & AI Engineer | Initial baseline generated from Prompt Kit. |
