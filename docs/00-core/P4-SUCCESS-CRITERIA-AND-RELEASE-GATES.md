# P4: Success Criteria and Release Gates

| Field | Value |
|---|---|
| **Title** | Success Criteria and Release Gates |
| **Owner** | Product Owner & SRE Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Orchestrator / P4 |
| **Tier & Level** | Product Tier 3 / Security Tier 3 / Reliability Tier 2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-CORE-001..005, REQ-SEC-001..005, G6, R9, A7, S3, E10 |

## Purpose
Defines measurable north-star/guardrail metrics and mandatory Go/No-Go release gates for Phase 01 through Phase 05.

## Content
### 1. Success & Guardrail Metrics
| Metric ID | Metric | Baseline | Target | Owner |
|---|---|---|---|---|
| `MET-NS-001` | Governed Task Resolution Rate (Eval Suite) | N/A (Phase 01) | >= 85% | AI Engineer |
| `MET-RAG-001` | Retrieval Recall@10 (Golden Set v1) | N/A (Phase 01) | >= 90% | AI Engineer |
| `MET-RAG-002` | Grounded Faithfulness & Citation Accuracy | N/A (Phase 01) | >= 95% | AI Engineer |
| `MET-RAG-003` | False Abstention / Missed Abstention Rate | N/A (Phase 01) | <= 5% / <= 2% | AI Engineer |
| `MET-SEC-001` | Cross-Tenant Isolation Leakage Rate | 0% | **0% (Zero tolerance)** | Security Lead |
| `MET-SEC-002` | Critical/High Unresolved CVEs or Secret Leaks | 0 | **0** | DevOps Lead |
| `MET-REL-001` | Read-only MCP Tool p95 Latency | `[ASSUMPTION]` | < 400ms | SRE Lead |
| `MET-COST-001` | LLM Cost per Governed Task | `[UNVERIFIED]` | <= `$0.03` `[ASSUMPTION]` | AI Engineer |

### 2. Mandatory Release Gates (Go / No-Go)
| Gate ID | Phase | Criteria | Approver |
|---|---|---|---|
| `GATE-P0-01` | Phase 00 | P1–P5 signed; risk levels, tiers, and assumptions accepted. | Founder |
| `GATE-P1-01` | Phase 01 | Golden datasets (G6, R9, A7) & measurable SLOs/gates exist before coding. | Product Owner + Reviewer |
| `GATE-P2-01` | Phase 02 | Threat model (`S2`, `S5`), RLS schema (`B4`), OpenAPI (`B3`), ADRs, IaC (`C9`) approved. | Security + Tech Lead |
| `GATE-P3-01` | Phase 03 | All MVP milestones built; CI/CD green; baseline evals & experiment logs recorded. | Tech Lead |
| `GATE-P4-01` | Phase 04 | 0 cross-tenant leaks (`S8`), AI red-team pass, load test pass (`E8`), restore drill pass (`C8`), rollback pass (`D7`). | Independent Reviewer + SRE |
| `GATE-P5-01` | Phase 05 | Staged canary healthy; `E10` PRR 100% Yes/Accepted-Risk; Founder Go decision. | Founder (Non-Builder) |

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
