# P11: User-Facing Documentation, FAQ & Release Notes

| Field | Value |
|---|---|
| **Title** | User-Facing Documentation, FAQ & Release Notes |
| **Owner** | Product Owner & Tech Lead |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Orchestrator / P11 |
| **Tier & Level** | Product Tier 3 / Security Tier 3 / Reliability Tier 2 — L2 |
| **Handling Level** | Internal |
| **Related IDs** | P1, P9, P10, B3, A3 |

## Purpose
Provides merchant onboarding guide, MCP client connection instructions, FAQ, and release changelog.

## Content
### 1. Merchant Onboarding Quickstart
1. Create a tenant organization in the CommerceOps Admin Portal.
2. Connect your storefront (Shopify OAuth / API adapter) in **Settings -> Integrations**.
3. Upload merchant SOPs (return policy, shipping SLA, escalation rules) to the **Knowledge Base**.
4. Configure **Approval Rules** (default: any refund > `$0` or order cancellation requires human approval; read-only queries are autonomous).
5. Generate a scoped OAuth 2.1 / API client credential and connect your MCP client (Claude Desktop, Cursor, Gemini, or custom agent) to `https://mcp.commerceops.example/v1/mcp`.

### 2. Frequently Asked Questions
- **Can an AI agent issue refunds without approval?** No. Per `A4` and `REQ-AGT-002`, all financial/irreversible write tools default to `L-B` (human approval required) and execute with the calling user's RBAC scope.
- **Is merchant data isolated across tenants?** Yes. PostgreSQL `FORCE ROW LEVEL SECURITY` (`B4`, `B5`, `R8`) enforces `tenant_id` isolation at the database layer before any retrieval or tool execution.
- **How do I stop all agent actions in an emergency?** Trigger the **Global or Per-Tool Kill Switch** in the Admin Portal or via `POST /api/v1/admin/kill-switch` (`A6`).

### 3. Changelog
| Version | Date | Notes |
|---|---|---|
| 1.0.0-rc1 | {DATE} | Initial architecture, documentation, prompts, and starter repository baseline. |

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
