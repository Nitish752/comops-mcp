# G8: LLM Cost and Latency Budget

| Field | Value |
|---|---|
| **Title** | LLM Cost and Latency Budget |
| **Owner** | AI Engineer & Product Owner |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 02 LLM / G8 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | MET-COST-001, O8, C11 |

## Purpose
Estimates per-request token cost and latency targets; pricing marked [UNVERIFIED] until checked at build time.

## Content
- **Latency Target:** TTFT `< 800ms`, Total LLM/RAG p95 `< 3.5s` (`[ASSUMPTION]`).
- **Cost Target:** `<= $0.03` per governed task (`[ASSUMPTION]`, token pricing `[UNVERIFIED]` until verified against Google AI pricing page on build date).
- **Levers:** Route 80%+ traffic to `gemini-2.5-flash`, cap output tokens at `1,024`, enable prompt caching for static system/SOP prefixes.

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
| 1.0.0 | 2026-12-08 | AI Engineer & Product Owner | Initial baseline generated from Prompt Kit. |
