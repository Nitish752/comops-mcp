# B10: Developer Onboarding Guide

| Field | Value |
|---|---|
| **Title** | Developer Onboarding Guide |
| **Owner** | Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 01 Backend / B10 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | D9, repo-starter/DEVELOPMENT_GUIDE.md |

## Purpose
Provides verified local setup steps; detailed commands live in `repo-starter/DEVELOPMENT_GUIDE.md`.

## Content
1. Prerequisites: Node.js 22 LTS, Docker & Docker Compose, Git.
2. Copy `repo-starter/.env.example` to `.env` (placeholders only; never commit `.env`).
3. Run `docker compose up -d postgres redis` to start PostgreSQL 16 (`pgvector`) and Redis 7.
4. Run `npm ci && npm run db:migrate && npm run dev` to boot the API/MCP server.
5. Run `npm test` to verify unit and RLS isolation tests pass locally.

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
