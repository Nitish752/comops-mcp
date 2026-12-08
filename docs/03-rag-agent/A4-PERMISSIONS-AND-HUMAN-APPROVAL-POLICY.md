# A4: Permissions and Human Approval Policy

| Field | Value |
|---|---|
| **Title** | Permissions and Human Approval Policy |
| **Owner** | Security Reviewer & Product Owner |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 Agent / A4 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | REQ-AGT-001, REQ-AGT-002, B5 |

## Purpose
Enforces end-user permission inheritance and defines the exact human approval UX and separation of duties.

## Content
- **End-User Identity:** Every MCP tool executes strictly with the calling user's `tenant_id` and `roles` (`REQ-AGT-002`).
- **Approval Payload:** Approvers see exact human-readable summary: `[Tenant, Order #, Dollar Amount, Reason, Proposer, Expiry]` — never vague text.
- **Separation of Duties:** An `operator` who proposes a refund cannot self-approve (`manager` or `admin` required).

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
| 1.0.0 | 2026-12-08 | Security Reviewer & Product Owner | Initial baseline generated from Prompt Kit. |
