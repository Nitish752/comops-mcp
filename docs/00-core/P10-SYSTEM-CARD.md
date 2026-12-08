# P10: Project-Level System Card & Known Limitations

| Field | Value |
|---|---|
| **Title** | Project-Level System Card & Known Limitations |
| **Owner** | AI Engineer & Product Owner |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Orchestrator / P10 |
| **Tier & Level** | Product Tier 3 / Security Tier 3 / Reliability Tier 2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | R13, G6, G7, S5 |

## Purpose
Documents what CommerceOps MCP does, what it does not do, latest measured evaluation results, and known limitations.

## Content
### 1. Intended Use & Out-of-Scope
- **Intended Use:** Governed MCP tool execution and policy-grounded RAG for B2B e-commerce operations teams and authorized AI assistants.
- **Not Intended For:** Autonomous, unapproved financial disbursements; PCI-DSS raw cardholder data processing; legal or tax advice.

### 2. Latest Measured Evaluation Results
- **Status:** `[UNVERIFIED — Pre-Implementation Baseline]`. Golden evaluation suites (`G6`, `R9`, `A7`) are defined in Phase 01 and executed in Phase 03/04.

### 3. Known Limitations
1. MVP supports Shopify adapter only; other ERPs require custom adapters (`B8`).
2. Write actions (`L-B`) introduce human-in-the-loop latency until approval is granted (`A4`).
3. Scanned image-only PDFs require OCR preprocessing (`R3`), which may degrade table extraction accuracy.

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
