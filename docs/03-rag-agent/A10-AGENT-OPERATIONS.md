# A10: Agent Operations

| Field | Value |
|---|---|
| **Title** | Agent Operations |
| **Owner** | AI Engineer & SRE Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 Agent / A10 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | O10, E4, E11 |

## Purpose
Defines agent-specific operational metrics, phased rollout (read-only first), and kill-switch runbook links.

## Content
- **Rollout:** Phase 05 canary starts with `L-A` read tools enabled, then enables `L-B` approval-gated writes.
- **Signals:** `agent.tool_error_rate`, `agent.approval_rejection_rate`, `agent.kill_switch_active`, `agent.cost_per_task`.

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
