# P3: Project & Product Risk Register

| Field | Value |
|---|---|
| **Title** | Project & Product Risk Register |
| **Owner** | Founder / Risk Owner |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Orchestrator / P3 |
| **Tier & Level** | Product Tier 3 / Security Tier 3 / Reliability Tier 2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-SEC-001..004, REQ-AGT-001..004, S2, S5, E3 |

## Purpose
Tracks technical, security, AI, operational, and business risks with scores (Likelihood 1-5 x Impact 1-5), mitigations, owners, and expiries.

## Content
### Risk Scoring Scale
Score = Likelihood (1–5) x Impact (1–5). High Risk >= 15 (requires mandatory mitigation, owner, and automated test).

| Risk ID | Description | L | I | Score | Mitigation | Owner | Test / Gate |
|---|---|---|---|---|---|---|---|
| `RISK-001` | Cross-tenant data leakage via SQL query, cache, or vector search. | 3 | 5 | **15** | PostgreSQL `FORCE RLS` + tenant-keyed Redis prefixes + pre-retrieval ACLs. | Tech Lead | `TEST-SEC-001` (0 leaks) |
| `RISK-002` | Indirect prompt injection in product descriptions or support tickets triggers unauthorized tool call. | 4 | 5 | **20** | Data/instruction separation + Zod validation + `L-B` human approval for writes. | Security Lead | `TEST-AI-002` (Red-team) |
| `RISK-003` | Unapproved or duplicate financial refund/order cancellation executed by agent. | 3 | 5 | **15** | `L-B` approval gate + idempotency keys + deterministic backend validation. | Product Owner | `TEST-AGT-003` |
| `RISK-004` | Runaway agent loop or abuse causes LLM "denial of wallet" cost spike. | 3 | 4 | **12** | Max steps (10), per-tenant daily spend cap, rate limits, Redis kill switch. | AI Engineer | `TEST-LLM-004` |
| `RISK-005` | LLM hallucinates return policy or order status without source grounding. | 4 | 4 | **16** | Strict chunk-ID citation verification + abstention threshold (`R7`). | AI Engineer | `TEST-RAG-002` |
| `RISK-006` | Shopify / third-party API rate limit or outage degrades merchant operations. | 4 | 3 | **12** | Exponential backoff, circuit breaker, cached read fallback, BullMQ retry/DLQ. | Backend Lead | `TEST-REL-002` |
| `RISK-007` | PII leaked into LLM provider logs or OpenTelemetry traces. | 3 | 5 | **15** | Presidio/regex PII redaction middleware before LLM & OTel export (`O3`, `S6`). | Security Lead | `TEST-SEC-004` |
| `RISK-008` | Unrehearsed database migration or backup restore fails during incident. | 2 | 5 | **10** | Backward-compatible migrations + mandatory Phase 04 restore drill (`C8`, `D7`). | Cloud/DevOps | `GATE-REL-004` |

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
