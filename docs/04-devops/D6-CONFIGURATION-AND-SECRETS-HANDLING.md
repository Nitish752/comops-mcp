# D6: Configuration and Secrets Handling

| Field | Value |
|---|---|
| **Title** | Configuration and Secrets Handling |
| **Owner** | DevOps Lead & Security Reviewer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 04 DevOps / D6 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | REQ-SEC-005, C10, repo-starter/.env.example |

## Purpose
Separates code from config and prohibits secrets in repo, docs, or logs.

## Content
- Non-secret env vars in Terraform/Cloud Run config; secrets (`DATABASE_URL`, `SHOPIFY_CLIENT_SECRET`, `GEMINI_API_KEY`, `JWT_SIGNING_KEY`) injected at runtime from GCP Secret Manager (`C10`).
- `.env.example` lists all required keys with placeholder values only.

## Decisions and Why
- Aligned with `ADR-005` (GCP Cloud Run), `P4-SUCCESS-CRITERIA-AND-RELEASE-GATES.md`, and `P7-DECISION-LOG.md`.

## Accepted Risks
- None accepted without named owner and expiry in `P3-RISK-REGISTER.md`.

## Assumptions
- `[ASSUMPTION]` GitHub + GitHub Actions CI/CD deploying immutable container digests to GCP Cloud Run.

## Open Questions
- `TBD - DevOps/Cloud Lead - Phase 02`: Confirm exact GCP project IDs and Workload Identity Federation pool names.

## Change History
| Version | Date | Author | Summary |
|---|---|---|---|
| 1.0.0 | 2026-12-08 | DevOps Lead & Security Reviewer | Initial baseline generated from Prompt Kit. |
