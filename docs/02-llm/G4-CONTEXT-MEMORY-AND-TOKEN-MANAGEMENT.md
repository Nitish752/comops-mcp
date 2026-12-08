# G4: Context, Memory and Token Management

| Field | Value |
|---|---|
| **Title** | Context, Memory and Token Management |
| **Owner** | AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 02 LLM / G4 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | R6, G8 |

## Purpose
Specifies per-request token budgets, truncation priority, and permission-safe caching.

## Content
- **Token Budget (per RAG/Triage request):** System prompt `<= 1,000` tokens; Retrieved SOP chunks `<= 4,000` tokens; Conversation history `<= 2,000` tokens; Output reserve `1,024` tokens.
- **Truncation:** Drop oldest conversation turns first; NEVER drop system instructions or permission-filtered SOP citations.
- **Caching:** Never cache LLM responses across `tenant_id` or `role_acl` boundaries.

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
| 1.0.0 | 2026-12-08 | AI Engineer | Initial baseline generated from Prompt Kit. |
