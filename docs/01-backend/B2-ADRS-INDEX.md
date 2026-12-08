# B2: Architecture Decision Records Index

| Field | Value |
|---|---|
| **Title** | Architecture Decision Records Index |
| **Owner** | Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B2 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | ADR-001..008, P7 |

## Purpose
Indexes all backend and system Architecture Decision Records stored in `docs/adr/`.

## Content
| ADR | Title | Status | File |
|---|---|---|---|
| `ADR-001` | TypeScript & Node.js 22 with Official MCP SDK | Proposed (Baseline) | `docs/adr/ADR-001.md` |
| `ADR-002` | PostgreSQL 16 with pgvector and FORCE RLS | Proposed (Baseline) | `docs/adr/ADR-002.md` |
| `ADR-003` | Default Autonomy L-B for Financial & Write Tools | Proposed (Baseline) | `docs/adr/ADR-003.md` |
| `ADR-004` | Google Gemini API Behind Provider Abstraction | Proposed (Baseline) | `docs/adr/ADR-004.md` |
| `ADR-005` | GCP Cloud Run, Cloud SQL, and Memorystore Redis | Proposed (Baseline) | `docs/adr/ADR-005.md` |
| `ADR-006` | Hybrid Retrieval (pgvector + tsvector) with Pre-Filters | Proposed (Baseline) | `docs/adr/ADR-006.md` |
| `ADR-007` | OAuth 2.1 + PKCE and Hashed Scoped API Keys | Proposed (Baseline) | `docs/adr/ADR-007.md` |
| `ADR-008` | Redis Pub/Sub Global & Per-Tool Kill Switch | Proposed (Baseline) | `docs/adr/ADR-008.md` |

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
