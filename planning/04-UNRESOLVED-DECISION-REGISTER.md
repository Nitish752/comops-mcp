# CommerceOps MCP — Unresolved Decision, Assumption & Unverified Register
**Version:** 1.0.0 | **Last Updated:** 2026-12-08 | **Owner:** Founder / TPM

Per `00-orchestrator.md` Rules 2–3, all assumptions (`[ASSUMPTION]`), unverified vendor/benchmark figures (`[UNVERIFIED]`), and human decisions (`TBD`) are tracked here with owners and blocking gates.

## 1. Pending Founder / Human Decisions (`TBD`)
| ID | Decision Required | Default `[ASSUMPTION]` Used in Baseline | Owner | Blocking Gate | Status |
|---|---|---|---|---|---|
| `DEC-001` | Confirm Node.js 22 + TypeScript + MCP SDK (`ADR-001`). | Yes (TypeScript + Fastify) | Founder | `GATE-P0-01` | Pending Approval |
| `DEC-002` | Confirm PostgreSQL 16 + `pgvector` + `FORCE RLS` (`ADR-002`). | Yes (Single Postgres cluster + RLS) | Founder | `GATE-P0-01` | Pending Approval |
| `DEC-003` | Confirm Autonomy `L-B` for all financial/write tools (`ADR-003`). | Yes (`L-A` read, `L-B` write) | Founder / Risk Owner | `GATE-P1-01` | Pending Approval |
| `DEC-004` | Confirm primary cloud (GCP `us-central1` vs. `asia-south1`) & data residency. | GCP `us-central1` | Founder / Legal | `GATE-P2-01` | Pending Approval |
| `DEC-005` | Confirm initial storefront connector (Shopify first vs. WooCommerce). | Shopify Admin API first | Founder | `GATE-P2-01` | Pending Approval |
| `DEC-006` | Confirm monthly cloud & LLM budget caps and named non-builder release approver. | `$500/mo` infra + `$0.03/task` LLM `[ASSUMPTION]` | Founder / Finance | `GATE-P1-01` | Pending Approval |

## 2. `[UNVERIFIED]` Items Requiring Measurement or Vendor Confirmation
| ID | Item | Where Referenced | How to Verify | Target Phase |
|---|---|---|---|---|
| `UNV-001` | Gemini 2.5 Flash/Pro & `text-embedding-004` exact per-1M token pricing & rate limits | `G1`, `G8`, `O8` | Verify against official Google AI / Vertex AI pricing page on build date | Phase 01 / 02 |
| `UNV-002` | Google Gemini / Vertex AI enterprise zero-data-retention (ZDR) & no-training contract terms | `G9`, `S6`, `S11` | Legal/Security review of signed DPA / API terms | Phase 01 |
| `UNV-003` | Cloud SQL & Cloud Run monthly cost & quota limits | `C7`, `C11` | Verify GCP Pricing Calculator & project quotas | Phase 02 |
| `UNV-004` | Read-only p95 < 400ms & RAG p95 < 3.5s latency targets | `P4`, `E2`, `E8` | Execute k6 load test against staging | Phase 04 |
| `UNV-005` | RPO <= 15m / RTO <= 60m backup restore & DB migration rollback | `C8`, `D7`, `E9` | Execute Phase 04 Game Day restore & rollback drills | Phase 04 |
