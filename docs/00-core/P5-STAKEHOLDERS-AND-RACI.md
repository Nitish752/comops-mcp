# P5: Stakeholders and RACI Matrix

| Field | Value |
|---|---|
| **Title** | Stakeholders and RACI Matrix |
| **Owner** | Founder / TPM |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Orchestrator / P5 |
| **Tier & Level** | Product Tier 3 / Security Tier 3 / Reliability Tier 2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | P1, P4, P9, E5, E6, E10 |

## Purpose
Assigns explicit human ownership (Responsible, Accountable, Consulted, Informed) across all project decisions and approvals.

## Content
| Activity / Gate | Founder / Product Owner | Tech / Backend Lead | AI / RAG Engineer | Security Reviewer | DevOps / SRE / Cloud | Independent Reviewer |
|---|---|---|---|---|---|---|
| Requirements & Scope (`P2`) | **A / R** | C | C | C | I | I |
| Risk Acceptance & Expiry (`P3`) | **A** | R | C | **R** | C | C |
| Architecture & ADRs (`B1`, `B2`) | C | **A / R** | C | C | C | I |
| Threat Model & RLS (`S2`, `S5`, `B5`) | I | R | C | **A / R** | C | C |
| Eval Golden Sets & Scoring (`G6`, `R9`, `A7`) | C | I | **R** | C | I | **A** |
| Agent Autonomy & Approvals (`A1`, `A4`) | **A** | C | R | **R** | I | I |
| Production Release Go/No-Go (`P9`, `E10`) | **A** | R | C | C | R | **R** |
| Security / Quality Incident (`S10`, `E6`, `O13`) | I | R | R | **A (Sec)** | **A (SRE)** | I |

*Rule (`00-orchestrator.md` Sec 2.6): The person who builds a system must never be its only evaluator or release approver.*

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
