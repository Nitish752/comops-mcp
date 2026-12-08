# B3: API Specification & Contracts

| Field | Value |
|---|---|
| **Title** | API Specification & Contracts |
| **Owner** | Backend Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B3 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-CORE-001, REQ-CORE-003, openapi.yaml |

## Purpose
Documents REST and MCP transport conventions, error model, pagination, rate limits, and idempotency; authoritative REST schema lives in `docs/01-backend/openapi.yaml`.

## Content
### 1. Authoritative OpenAPI File
- Source of truth: `docs/01-backend/openapi.yaml` (OpenAPI 3.1.0). Never hand-duplicate endpoint schemas; generate client types from `openapi.yaml`.
- **MCP Endpoint:** `POST /v1/mcp` and `GET /v1/mcp` (Streamable HTTP + SSE JSON-RPC 2.0).

### 2. Cross-Cutting API Rules
- **Error Model:** RFC 9457 Problem Details (`type`, `title`, `status`, `detail`, `request_id`, `retryable: boolean`). Never leak stack traces or SQL errors.
- **Idempotency:** All `POST`/`PATCH` write endpoints and write MCP tools require `Idempotency-Key` header/argument (24h TTL in Redis).
- **Pagination:** Cursor-based (`cursor`, `limit` max 100) on all list endpoints.
- **Rate Limits:** Token bucket per `tenant_id` (default 120 req/min REST, 60 tool calls/min MCP).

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
| 1.0.0 | 2026-12-08 | Backend Lead | Initial baseline generated from Prompt Kit. |
