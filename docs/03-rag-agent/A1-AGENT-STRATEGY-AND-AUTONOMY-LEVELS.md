# A1: Agent Strategy and Autonomy Levels

| Field | Value |
|---|---|
| **Title** | Agent Strategy and Autonomy Levels |
| **Owner** | Product Owner & AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 Agent / A1 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-AGT-001..004, ADR-003 |

## Purpose
Defines agent scope, autonomy levels (L-A/L-B/L-C), and mandatory human approval for financial/write actions.

## Content
| Autonomy Level | Definition | Assigned CommerceOps Tools |
|---|---|---|
| **L-A (Autonomous Read)** | Read-only queries; zero side effects. | `get_order`, `list_orders`, `get_inventory`, `search_sop`, `get_catalog` |
| **L-B (Act After Human Approval)** | Agent proposes exact parameters; human clicks Approve/Reject. | `issue_refund`, `cancel_order`, `adjust_inventory`, `update_fulfillment`, `create_po` |
| **L-C (Autonomous Write)** | **Disabled in MVP** (`DEC-003`); requires explicit Phase 06+ risk acceptance. | None |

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
| 1.0.0 | 2026-12-08 | Product Owner & AI Engineer | Initial baseline generated from Prompt Kit. |
