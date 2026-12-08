# G9: LLM Provider and Data Handling

| Field | Value |
|---|---|
| **Title** | LLM Provider and Data Handling |
| **Owner** | Tech Lead & Security/Legal |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 02 LLM / G9 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | REQ-SEC-004, S6, S11, O3 |

## Purpose
Documents what data classes may be sent to LLM providers and requires verified zero-training/retention terms before production.

## Content
- **Allowed to Send:** De-identified order IDs, SKU metadata, merchant SOP chunks.
- **Forbidden to Send:** Raw payment card numbers, OAuth tokens, passwords, unredacted customer emails/phones/addresses (redacted by `O3` middleware).
- **Provider Terms:** Zero-data-retention (ZDR) & no-training-on-customer-data terms `[UNVERIFIED — Legal/Founder must verify signed Vertex AI / Gemini Enterprise DPA before Phase 03/05 real data]`.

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
| 1.0.0 | 2026-12-08 | Tech Lead & Security/Legal | Initial baseline generated from Prompt Kit. |
