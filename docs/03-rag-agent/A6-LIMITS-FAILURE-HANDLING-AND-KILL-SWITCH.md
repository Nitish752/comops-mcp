# A6: Limits, Failure Handling and Kill Switch

| Field | Value |
|---|---|
| **Title** | Limits, Failure Handling and Kill Switch |
| **Owner** | AI Engineer & SRE Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 Agent / A6 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-AGT-003, REQ-AGT-004, ADR-008 |

## Purpose
Defines hard execution caps, loop detection, and the <5s Redis global/per-tool kill switch.

## Content
- **Hard Limits:** `max_steps = 10`, `max_tool_calls = 15`, `max_wall_time = 30s`, `max_daily_spend_per_tenant` in Redis.
- **Kill Switch (`ADR-008`):** `POST /v1/admin/kill-switch` sets Redis flag + publishes invalidation; checked before every tool invocation (`< 5s` propagation). Safe default on uncertainty: stop and escalate.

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
| 1.0.0 | 2026-12-08 | AI Engineer & SRE Lead | Initial baseline generated from Prompt Kit. |
