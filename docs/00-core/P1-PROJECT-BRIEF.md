# P1: Project Brief and Charter

| Field | Value |
|---|---|
| **Title** | Project Brief and Charter |
| **Owner** | Founder / Product Owner |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Orchestrator / P1 |
| **Tier & Level** | Product Tier 3 / Security Tier 3 / Reliability Tier 2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-CORE-001..005, P2, P3, P4, P5 |

## Purpose
Defines the CommerceOps MCP product charter, scope, users, classification tiers, and explicit intake assumptions.

## Content
### 1. Product Goal & North-Star Metric
**CommerceOps MCP** is a multi-tenant B2B SaaS Model Context Protocol (MCP) server and governed operations platform enabling e-commerce brands to connect AI assistants safely to live store operations (orders, inventory, catalog, fulfillment, refunds) and internal SOPs.
- **North-Star Metric (`MET-NS-001`)**: **Governed Task Resolution Rate** >= 85% on verified evaluation tasks with **0 cross-tenant leaks** and **0 unapproved financial mutations**.

### 2. Classification & Tiers (per Orchestrator Section 6)
| Dimension | Assigned Tier | Justification |
|---|---|---|
| **Project Types** | API/Backend (MCP + REST), LLM Feature, RAG, Tool-Using Agent, Data Pipeline | Exposes MCP tools, REST admin API, SOP RAG, and governed write agents. |
| **Product-Risk Tier** | **Tier 3** | Multi-tenant commercial SaaS; agent tools mutate orders, inventory, and refunds. |
| **Security Tier** | **Tier 3** | Multi-tenant isolation, OAuth/API keys, customer PII in orders, indirect prompt injection risk. |
| **Reliability Tier** | **Tier 2** | Standard B2B SaaS SLA (`[ASSUMPTION]` 99.9% target); graceful fallback to manual portal/read-only. |

### 3. In-Scope vs. Out-of-Scope (MVP)
- **In Scope:** MCP Streamable HTTP/SSE server (`@modelcontextprotocol/sdk`), OAuth 2.1 / scoped API key auth, PostgreSQL 16 + `pgvector` with `FORCE RLS`, Shopify adapter (primary), SOP/Catalog RAG with pre-retrieval ACLs, governed write tools with human-in-the-loop approval queue, global/per-tool kill switch, OpenTelemetry tracing, CI/CD + IaC.
- **Out of Scope (Post-MVP):** Custom model fine-tuning, autonomous L-C financial refunds without approval, AIOps auto-remediation (`AO1` deferred), multi-region active-active failover.

### 4. Explicit Intake Assumptions (`[ASSUMPTION]` List)
- `[ASSUMPTION-01]` Primary cloud: Google Cloud Platform (`us-central1` / `asia-south1` selectable per residency) using Cloud Run + Cloud SQL PostgreSQL 16 + Memorystore Redis.
- `[ASSUMPTION-02]` Primary LLM provider: Google Gemini API (`gemini-2.5-flash` for routing/extraction, `gemini-2.5-pro` for complex triage, `text-embedding-004` for RAG) behind a provider-agnostic interface.
- `[ASSUMPTION-03]` Primary storefront integration for MVP: Shopify Admin REST/GraphQL API; WooCommerce/custom ERP adapters follow in Phase 06+.
- `[ASSUMPTION-04]` Team: 1–2 engineers + AI coding assistant (Google AI Studio / Antigravity) with Founder as Product/Risk Owner and independent reviewer gate before production.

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
