# G10: Model Lifecycle and Migration

| Field | Value |
|---|---|
| **Title** | Model Lifecycle and Migration |
| **Owner** | AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 02 LLM / G10 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | O4, D5 |

## Purpose
Defines model pinning, deprecation monitoring, and shadow/canary migration procedure.

## Content
- **Pinning:** Pin exact model version IDs in `config/models.json` (never floating `latest` aliases in production).
- **Migration:** Run `G6` + `R9` + `A7` offline eval on candidate model -> 7-day shadow mode (`O11`) -> canary rollout -> update `P9`.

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
