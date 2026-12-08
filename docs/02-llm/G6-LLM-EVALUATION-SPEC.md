# G6: LLM Evaluation Specification

| Field | Value |
|---|---|
| **Title** | LLM Evaluation Specification |
| **Owner** | AI Engineer & Independent Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 02 LLM / G6 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | P4, R9, A7, O5 |

## Purpose
Defines golden datasets, metrics, judge calibration, and regression gates before prompt/model changes ship.

## Content
- **Dataset (`evals/llm_golden_v1.jsonl`):** `[ASSUMPTION]` Minimum 100 labeled examples (50 standard triage/extraction, 25 edge cases, 25 adversarial/should-refuse).
- **Metrics:** Schema Validity (`100%`), Intent Accuracy (`>= 92%`), Refusal Precision (`>= 95%`).
- **Judge Calibration:** LLM-as-judge calibrated against 30 human-labeled samples (`Cohen's kappa >= 0.80` target).
- **Regression Gate:** Any PR modifying `prompts/` or model config must pass CI eval with zero regression > 2% on any slice.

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
| 1.0.0 | 2026-12-08 | AI Engineer & Independent Reviewer | Initial baseline generated from Prompt Kit. |
