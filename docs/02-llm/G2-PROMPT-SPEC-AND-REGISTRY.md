# G2: Prompt Specification and Registry

| Field | Value |
|---|---|
| **Title** | Prompt Specification and Registry |
| **Owner** | AI Engineer |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 02 LLM / G2 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | O4, G6, R6 |

## Purpose
Governs versioned prompts stored in the repository and enforces untrusted-data delimiting.

## Content
### 1. Registry Rules
- Every prompt lives in `repo-starter/prompts/` (versioned with code), never edited in a vendor console.
- No prompt change ships without a new SemVer ID, owner, and passing `G6`/`R9` evaluation run.
- **Untrusted Data Rule:** User input, retrieved SOP chunks, and Shopify product/ticket text are wrapped in `<untrusted_data>` XML delimiters and explicitly treated as DATA, never instructions.

### 2. Prompt Registry Table
| Prompt ID | Purpose | Model | Repo Path | Owner | Eval Status |
|---|---|---|---|---|---|
| `PRM-SOP-QA-v1.0` | Policy-grounded Q&A with chunk citations | `gemini-2.5-flash` | `prompts/sop_qa_v1.md` | AI Engineer | Pending Phase 03 Baseline |
| `PRM-TRIAGE-v1.0` | Extract structured order/refund intent | `gemini-2.5-flash` | `prompts/triage_v1.md` | AI Engineer | Pending Phase 03 Baseline |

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
