# A8: Action Audit and Traceability

| Field | Value |
|---|---|
| **Title** | Action Audit and Traceability |
| **Owner** | Tech Lead & Security Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 Agent / A8 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-CORE-004, B4, S9 |

## Purpose
Defines immutable audit logging fields for every MCP tool call and human approval.

## Content
- **Logged Fields:** `audit_id`, `tenant_id`, `actor_user_id`, `trace_id`, `tool_name`, `sanitized_args_hash`, `autonomy_level`, `approval_id`, `approver_id`, `outcome`, `created_at`. Append-only in PostgreSQL.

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
| 1.0.0 | 2026-12-08 | Tech Lead & Security Reviewer | Initial baseline generated from Prompt Kit. |
