# G1: LLM Strategy and Model Selection

| Field | Value |
|---|---|
| **Title** | LLM Strategy and Model Selection |
| **Owner** | AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 02 LLM / G1 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | ADR-004, G6, G8, G9 |

## Purpose
Defines where LLMs are (and are not) used in CommerceOps MCP, model selection criteria, and cross-skill interfaces.

## Content
### 1. Where LLMs Are Used vs. Deterministic Code
- **LLM Used:** SOP policy Q&A synthesis (`R6`), support ticket triage, structured tool-argument extraction from natural language.
- **LLM NEVER Used:** Financial refund math, inventory arithmetic, RBAC authorization, RLS filtering, price calculations (100% deterministic TypeScript/SQL).

### 2. Candidate Models (`[UNVERIFIED]` until Phase 01/03 eval)
| Role | Primary Model | Fallback | Selection Criteria |
|---|---|---|---|
| Fast Routing & Extraction | `gemini-2.5-flash` | `gemini-2.5-pro` | Low TTFT, native JSON schema adherence |
| Complex Policy Reasoning | `gemini-2.5-pro` | `gemini-2.5-flash` | High faithfulness on multi-clause SOPs |
| Embeddings | `text-embedding-004` (768d) | `TBD` | Cost & `pgvector` index efficiency |

### 3. Interface Notes
| Interface | Other Skill | What This Skill Provides | What It Expects |
|---|---|---|---|
| Backend | Skill 01 | `LLMGateway` contract, timeouts, error codes | User/tenant context, deterministic math |
| RAG / Agent | Skill 03 | Grounding prompt rules, structured schemas | Pre-filtered chunks, tool risk levels |
| Security | Skill 07 | Refusal behavior, untrusted-data delimiting | Threat model (`S5`), red-team suite |
| LLMOps | Skill 05 | Prompt version IDs, token counts | OTel dashboards, drift alerts |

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
