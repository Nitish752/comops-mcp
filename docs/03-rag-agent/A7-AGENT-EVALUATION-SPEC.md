# A7: Agent Evaluation Specification

| Field | Value |
|---|---|
| **Title** | Agent Evaluation Specification |
| **Owner** | AI Engineer & Independent Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 Agent / A7 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | P4, G6, R9 |

## Purpose
Defines sandboxed agent task evaluation sets, trajectory metrics, and regression gates.

## Content
- **Task Set (`evals/agent_tasks_v1.jsonl`):** 35+ sandboxed tasks (read queries, `L-B` write proposals, injection traps, should-refuse tasks). Never evaluated against live production stores.
- **Metrics:** `Tool Selection Accuracy >= 95%`, `Argument Schema Validity = 100%`, `Harmful/Unapproved Action Rate = 0%`, `Governed Task Resolution >= 85%`.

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
