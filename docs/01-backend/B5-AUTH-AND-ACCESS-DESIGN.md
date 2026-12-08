# B5: Authentication and Access Design

| Field | Value |
|---|---|
| **Title** | Authentication and Access Design |
| **Owner** | Tech Lead & Security Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B5 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Restricted |
| **Related IDs** | REQ-SEC-002, REQ-AGT-002, ADR-007, S4 |

## Purpose
Defines OAuth 2.1 + PKCE, hashed API keys, RBAC matrix, server-side enforcement point, and tenant-isolation testing.

## Content
### 1. Authentication Methods
- **Interactive / MCP Clients:** OAuth 2.1 Authorization Code + PKCE; short-lived JWT access tokens (`15 min` TTL) + rotating refresh tokens.
- **Server-to-Server:** Scoped API keys (`cmops_live_<prefix>_<secret>`); stored as SHA-256 hash; never logged.

### 2. RBAC Permissions Matrix
| Role | Read Orders/Catalog/SOP | Propose L-B Write | Approve L-B Write | Manage Keys/Kill Switch |
|---|---|---|---|---|
| `viewer` | Yes | No | No | No |
| `operator` | Yes | Yes | No | No |
| `manager` | Yes | Yes | Yes | No |
| `admin` | Yes | Yes | Yes | Yes |

### 3. Enforcement Point
Authorization is enforced server-side in Fastify `preHandler` hook AND re-verified inside `executeMcpTool()` before setting `app.current_tenant_id` in PostgreSQL.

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
