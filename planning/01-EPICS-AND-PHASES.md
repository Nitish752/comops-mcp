# CommerceOps MCP — Epics & Phases Hierarchy
**Version:** 1.0.0 | **Last Updated:** 2026-12-08 | **Owner:** TPM / Product Owner

## 1. Epics Catalog
| Epic ID | Epic Name | Scope Summary | Linked Requirements | Target Phase(s) |
|---|---|---|---|---|
| `EPIC-01` | Governance, Evaluation & Risk Foundation | Charter, requirements, risk register, golden eval sets, SLOs, and measurable release gates before coding. | `REQ-CORE-001..005`, `REQ-SEC-001..005` | Phase 00, Phase 01 |
| `EPIC-02` | Multi-Tenant Core, Auth & RLS Data Plane | PostgreSQL 16 + `FORCE RLS`, OAuth 2.1/API keys, RBAC, immutable audit log, OpenAPI contract. | `REQ-CORE-003`, `REQ-CORE-004`, `REQ-SEC-001`, `REQ-SEC-002` | Phase 02, Phase 03 |
| `EPIC-03` | MCP Server & Storefront Connectors | Streamable HTTP/SSE MCP server, Zod tool contracts, Shopify adapter, BullMQ webhook sync, idempotency. | `REQ-CORE-001`, `REQ-CORE-002`, `REQ-CORE-005` | Phase 02, Phase 03 |
| `EPIC-04` | Scoped RAG & Policy Grounding | SOP/Catalog ingestion, `pgvector` + `tsvector` hybrid search, pre-retrieval ACLs, citations & abstention. | `REQ-RAG-001..004` | Phase 02, Phase 03 |
| `EPIC-05` | Governed Agent Workflows & Kill Switch | `L-B` human approval queue, user-scoped tool execution, hard spend/step limits, Redis kill switch. | `REQ-AGT-001..004` | Phase 02, Phase 03 |
| `EPIC-06` | DevSecOps, LLMOps & Cloud Infrastructure | Terraform IaC, GitHub Actions CI/CD, OTel tracing with PII redaction, cost/latency alerts, runbooks. | `REQ-SEC-003..005`, `REQ-REL-001..003` | Phase 02, Phase 03, Phase 04 |
| `EPIC-07` | Hardening, Staged Launch & Operations | Cross-tenant leakage tests, AI red-team, load/restore/rollback drills, canary launch, post-launch ops. | `REQ-SEC-001`, `REQ-REL-001..003` | Phase 04, Phase 05, Phase 06 |

## 2. Phase Breakdown (Aligned with `00-orchestrator.md` Section 8)
| Phase | Title | Epics | Milestones | Exit Gate |
|---|---|---|---|---|
| **Phase 00** | Foundation & Governance | `EPIC-01` | `MS-00-01`, `MS-00-02` | `GATE-P0-01` |
| **Phase 01** | Evaluation & Risk First | `EPIC-01` | `MS-01-01`, `MS-01-02` | `GATE-P1-01` |
| **Phase 02** | Architecture, Security & IaC Design | `EPIC-02`–`EPIC-06` | `MS-02-01`, `MS-02-02`, `MS-02-03` | `GATE-P2-01` |
| **Phase 03** | Core Build, Integrations & Eval | `EPIC-02`–`EPIC-06` | `MS-03-01`, `MS-03-02`, `MS-03-03`, `MS-03-04` | `GATE-P3-01` |
| **Phase 04** | Hardening, Red-Team & Drills | `EPIC-07` | `MS-04-01`, `MS-04-02`, `MS-04-03` | `GATE-P4-01` |
| **Phase 05** | Staged Launch & Go/No-Go | `EPIC-07` | `MS-05-01`, `MS-05-02` | `GATE-P5-01` |
| **Phase 06** | Operations & AIOps Gate | `EPIC-07` | `MS-06-01`, `MS-06-02` | Ongoing Cadence |
