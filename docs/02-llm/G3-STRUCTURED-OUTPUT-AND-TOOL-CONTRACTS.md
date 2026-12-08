# G3: Structured Output and Tool Contracts

| Field | Value |
|---|---|
| **Title** | Structured Output and Tool Contracts |
| **Owner** | AI Engineer & Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 02 LLM / G3 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-CORE-001, A3, B3 |

## Purpose
Defines strict Zod JSON schema enforcement, validation, and repair/fallback for all LLM outputs.

## Content
- Every structured LLM call passes a strict JSON Schema derived from Zod (`zod-to-json-schema`).
- **Validation & Repair:** Parse response with `schema.safeParse()`. On failure: retry once with validation error feedback (max 1 retry); on second failure, return structured `INVALID_MODEL_OUTPUT` error and fall back to human/deterministic path.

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
| 1.0.0 | 2026-12-08 | AI Engineer & Backend Lead | Initial baseline generated from Prompt Kit. |
