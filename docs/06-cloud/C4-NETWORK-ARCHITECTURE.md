# C4: Network Architecture

| Field | Value |
|---|---|
| **Title** | Network Architecture |
| **Owner** | Cloud Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 06 Cloud / C4 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | A5, S2, S4 |

## Purpose
Defines public HTTPS ingress (Cloud Load Balancer + Cloud Armor WAF), private VPC for Postgres/Redis, and egress allow-lists.

## Content
```mermaid
flowchart LR
  User[MCP / Portal Client] --> LB[HTTPS LB + Cloud Armor WAF]
  LB --> CR[Cloud Run API/MCP]
  CR --> VPC[Private VPC Connector]
  VPC --> SQL[(Cloud SQL Postgres 16 - Private IP)]
  VPC --> RED[(Memorystore Redis - Private IP)]
  CR --> EGRESS[Cloud NAT -> Allow-listed Shopify & Gemini APIs]
```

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
| 1.0.0 | 2026-12-08 | Cloud Lead | Initial baseline generated from Prompt Kit. |
