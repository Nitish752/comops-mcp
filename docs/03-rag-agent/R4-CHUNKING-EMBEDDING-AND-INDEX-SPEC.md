# R4: Chunking, Embedding and Index Specification

| Field | Value |
|---|---|
| **Title** | Chunking, Embedding and Index Specification |
| **Owner** | AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 03 RAG / R4 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | ADR-002, ADR-006 |

## Purpose
Specifies versioned chunking parameters, embedding model, and HNSW + GIN index configuration.

## Content
- **Chunking (`chunk_cfg_v1`):** Structure-aware Markdown/header split, target `400` tokens, overlap `50` tokens, prepended with `[Doc Title > Section]`.
- **Indexes:** `pgvector` HNSW (`m=16, ef_construction=64`, cosine) + PostgreSQL `GIN` on `tsvector`.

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
| 1.0.0 | 2026-12-08 | AI Engineer | Initial baseline generated from Prompt Kit. |
