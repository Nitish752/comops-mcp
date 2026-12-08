# B1: Backend Architecture

| Field | Value |
|---|---|
| **Title** | Backend Architecture |
| **Owner** | Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B1 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-CORE-001..005, REQ-SEC-001..002, ADR-001, ADR-002 |

## Purpose
Defines the modular-monolith backend architecture, request lifecycles, data stores, and cross-skill interfaces.

## Content
### 1. Architecture Style & Components
- **Style:** Modular Monolith (`TypeScript` + `Node.js 22` + `Fastify`) deployed as stateless containers (`API/MCP Service` + `BullMQ Worker Service`). Chosen over microservices to eliminate distributed-transaction overhead while maintaining strict module boundaries (`auth/`, `mcp/`, `rag/`, `connectors/`, `approvals/`, `audit/`).
- **Data Stores:** PostgreSQL 16 + `pgvector` (system of record, `FORCE RLS`, embeddings, `audit_logs`); Redis 7 (BullMQ queues, rate limits, idempotency cache, kill-switch pub/sub).

### 2. Request Lifecycle (Top 3 Flows)
```mermaid
sequenceDiagram
  participant C as MCP Client
  participant A as Auth/RBAC Middleware
  participant K as Redis Kill Switch
  participant M as MCP Tool Router
  participant DB as Postgres (FORCE RLS)
  C->>A: POST /v1/mcp (OAuth JWT / API Key)
  A->>K: Check global/tool kill switch
  K-->>A: Active
  A->>M: Execute tool with user_id, tenant_id, roles
  M->>DB: BEGIN; SET LOCAL app.current_tenant_id = ...
  DB-->>M: Scoped rows / Audit insert
```

### 3. Non-Functional Targets
- Read-only p95 latency: `< 400ms` (`REQ-REL-002`, `[ASSUMPTION]`).
- Availability: `99.9%` (`REQ-REL-001`, `[ASSUMPTION]`).

### 4. Interface Notes
| Interface | Other Skill | What This Skill Provides | What It Expects |
|---|---|---|---|
| LLM / RAG / Agent | Skills 02 & 03 | Tool execution runtime, per-user RBAC context, timeout/retry wrapper | Zod schemas, prompt registry, retrieval pre-filters |
| DevOps | Skill 04 | Build/test scripts, `/healthz` & `/readyz`, SQL migrations | CI pipeline, immutable container tags |
| Cloud | Skill 06 | Connection pool & memory sizing, Redis/Postgres requirements | Managed Cloud SQL, Memorystore, Secret Manager |
| Security | Skill 07 | `FORCE RLS` wrapper, server-side RBAC, immutable audit log | Threat model (`S2`), red-team criteria (`S8`) |
| Observability | Skill 05 / 08 | Structured Pino logs, `x-request-id`, OTel spans | Dashboards, SLO alerts |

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
| 1.0.0 | 2026-12-08 | Tech Lead | Initial baseline generated from Prompt Kit. |
