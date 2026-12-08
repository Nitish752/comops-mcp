# P2: Product & Non-Functional Requirements

| Field | Value |
|---|---|
| **Title** | Product & Non-Functional Requirements |
| **Owner** | Product Owner |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Orchestrator / P2 |
| **Tier & Level** | Product Tier 3 / Security Tier 3 / Reliability Tier 2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-CORE-001..005, REQ-SEC-001..005, REQ-AGT-001..004, REQ-RAG-001..004, REQ-REL-001..003 |

## Purpose
Authoritative MoSCoW functional and non-functional requirements with unique IDs for end-to-end traceability.

## Content
### 1. Functional Requirements (Must / Should / Won't)
| ID | Priority | Category | Requirement | Owner |
|---|---|---|---|---|
| `REQ-CORE-001` | Must | MCP Server | Expose MCP tools over Streamable HTTP/SSE (JSON-RPC 2.0) with strict Zod input/output schemas. | Backend Lead |
| `REQ-CORE-002` | Must | Connectors | Provide Shopify connector adapter for Orders, Inventory, Catalog, and Refunds with idempotency keys. | Backend Lead |
| `REQ-CORE-003` | Must | Admin Portal | Provide REST API for tenant onboarding, connector setup, RBAC management, and approval queue. | Backend Lead |
| `REQ-CORE-004` | Must | Audit | Record immutable, append-only audit log for every MCP tool call, approval decision, and admin change. | Tech Lead |
| `REQ-CORE-005` | Should | Connectors | Support webhook ingestion from storefronts to keep local inventory/order cache fresh (< 60s lag). | Backend Lead |
| `REQ-RAG-001` | Must | RAG | Ingest merchant SOPs (Markdown, PDF, HTML) with chunk metadata (`tenant_id`, `role_acl`, `version`, `status`). | Data/AI Eng |
| `REQ-RAG-002` | Must | RAG | Enforce `tenant_id` and `role_acl` pre-filters at database/vector query time BEFORE LLM context packing. | Tech Lead |
| `REQ-RAG-003` | Must | RAG | Ground answers in retrieved chunks with deterministic chunk-ID citations; abstain when evidence is insufficient. | AI Engineer |
| `REQ-RAG-004` | Should | RAG | Support hybrid search (dense `pgvector` + PostgreSQL `tsvector` BM25) with Reciprocal Rank Fusion. | AI Engineer |
| `REQ-AGT-001` | Must | Agent | Classify all tools by risk (`read-only`, `reversible-write`, `irreversible/financial`); default writes to `L-B` approval. | Product Owner |
| `REQ-AGT-002` | Must | Agent | Execute every tool using the calling end-user's RBAC permissions (never a broad service identity). | Security Lead |
| `REQ-AGT-003` | Must | Agent | Enforce hard limits (max steps=10, max tool calls=15, timeout=30s, per-tenant daily token/cost cap). | AI Engineer |
| `REQ-AGT-004` | Must | Agent | Provide instant global and per-tool kill switches (`< 5s` propagation via Redis pub/sub). | SRE Lead |

### 2. Non-Functional & Security Requirements
| ID | Priority | Category | Target / Specification | Owner |
|---|---|---|---|---|
| `REQ-SEC-001` | Must | Isolation | PostgreSQL `FORCE ROW LEVEL SECURITY` on all tenant tables; 0 cross-tenant leaks in automated suite. | Security Lead |
| `REQ-SEC-002` | Must | Auth | OAuth 2.1 + PKCE / hashed scoped API keys; short-lived JWTs (15 min); server-side RBAC on every route/tool. | Security Lead |
| `REQ-SEC-003` | Must | AI Security | Treat all user input, SOP docs, and tool outputs as untrusted data; block/quarantine injection attempts. | Security Lead |
| `REQ-SEC-004` | Must | Privacy | Redact PII (emails, phones, addresses, payment tokens) before LLM logging/tracing; configurable retention. | Privacy/Sec |
| `REQ-SEC-005` | Must | Supply Chain | Zero critical/high CVEs in container/npm dependencies; zero secrets in repo (Gitleaks/Trivy gated). | DevOps Lead |
| `REQ-REL-001` | Must | Availability | 99.9% monthly API/MCP availability (`[ASSUMPTION]`); graceful degradation to read-only if LLM provider fails. | SRE Lead |
| `REQ-REL-002` | Must | Latency | Read-only MCP tool p95 < 400ms; RAG/LLM-assisted tool p95 < 3.5s (`[ASSUMPTION]` until Phase 04 load test). | SRE Lead |
| `REQ-REL-003` | Must | Recovery | RPO <= 15 minutes, RTO <= 60 minutes; tested backup restore before Phase 05 launch. | Cloud Lead |

## Decisions and Why
- See linked ADRs in `docs/adr/` and `docs/00-core/P7-DECISION-LOG.md`.

## Accepted Risks
- None accepted at this stage.

## Assumptions
- `[ASSUMPTION]` Standard B2B SaaS multi-tenant deployment on GCP Cloud Run + PostgreSQL 16 (`pgvector` + `FORCE RLS`).

## Open Questions
- `TBD - Founder/Product Owner - Before Phase 02 exit`: Confirm initial launch connector priority (Shopify first vs. WooCommerce).

## Change History
| Version | Date | Author | Summary |
|---|---|---|---|
| 1.0.0 | 2026-12-08 | Principal TPM / Documentation Lead | Initial complete baseline generated from Prompt Kit v1. |
