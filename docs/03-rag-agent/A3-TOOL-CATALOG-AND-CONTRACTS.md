# A3: MCP Tool Catalog and Contracts

| Field | Value |
|---|---|
| **Title** | MCP Tool Catalog and Contracts |
| **Owner** | AI Engineer & Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 Agent / A3 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-CORE-001, REQ-AGT-001, B3 |

## Purpose
Authoritative catalog of all MCP tools with risk level, RBAC permission, idempotency, and approval rule.

## Content
| Tool Name | Risk Level | Autonomy | Required Role | Idempotency | Timeout |
|---|---|---|---|---|---|
| `orders.get` | Read-only | `L-A` | `viewer+` | N/A | 5s |
| `orders.list` | Read-only | `L-A` | `viewer+` | N/A | 5s |
| `inventory.get` | Read-only | `L-A` | `viewer+` | N/A | 5s |
| `sop.search` | Read-only | `L-A` | `viewer+` | N/A | 5s |
| `orders.cancel` | Irreversible | `L-B` | `operator+` (propose), `manager+` (approve) | Required | 10s |
| `refunds.issue` | Financial / Irreversible | `L-B` | `operator+` (propose), `manager+` (approve) | Required | 10s |
| `inventory.adjust` | Reversible write | `L-B` | `operator+` (propose), `manager+` (approve) | Required | 10s |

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
