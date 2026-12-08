# P7: Master Decision Log

| Field | Value |
|---|---|
| **Title** | Master Decision Log |
| **Owner** | Founder / Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Orchestrator / P7 |
| **Tier & Level** | Product Tier 3 / Security Tier 3 / Reliability Tier 2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | ADR-001..008, P3, P6 |

## Purpose
Records all binding product, architecture, security, and scope decisions with owners and links to ADRs.

## Content
| Decision ID | Date | Decision | Owner | Status | Link |
|---|---|---|---|---|---|
| `DEC-001` | {DATE} | Use TypeScript + Node.js 22 + `@modelcontextprotocol/sdk` for MCP & REST API. | Tech Lead | `[ASSUMPTION]` Pending Founder | `ADR-001` |
| `DEC-002` | {DATE} | Use PostgreSQL 16 + `pgvector` with `FORCE ROW LEVEL SECURITY` for tenant isolation & RAG. | Tech Lead | `[ASSUMPTION]` Pending Founder | `ADR-002` |
| `DEC-003` | {DATE} | Default all write/financial agent tools to Autonomy `L-B` (human approval required). | Founder / Risk Owner | `[ASSUMPTION]` Pending Founder | `ADR-003` |
| `DEC-004` | {DATE} | Use Google Gemini API (`gemini-2.5-flash` / `pro` + `text-embedding-004`) behind provider abstraction. | AI Engineer | `[ASSUMPTION]` Pending Founder | `ADR-004` |
| `DEC-005` | {DATE} | Host on GCP Cloud Run + Cloud SQL + Memorystore Redis (`us-central1` default). | Cloud Lead | `[ASSUMPTION]` Pending Founder | `ADR-005` |
| `DEC-006` | {DATE} | Defer AIOps (`Skill 08`) to Phase 06+ until SRE baseline & 30 days of prod telemetry exist. | SRE Lead | Approved by Gate Rule | `AO1` |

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
