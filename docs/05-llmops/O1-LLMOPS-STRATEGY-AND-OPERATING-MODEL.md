# O1: LLMOps Strategy and Operating Model

| Field | Value |
|---|---|
| **Title** | LLMOps Strategy and Operating Model |
| **Owner** | AI Engineer & PO |
| **Status** | Approved (Baseline) |
| **Version** | 1.0.0 |
| **Last Updated** | 2026-12-08 |
| **Skill & Doc ID** | Skill 05 LLMOps / O1 |
| **Tier & Level** | Product T3 / Security T3 / Reliability T2 — L3 |
| **Handling Level** | Internal |
| **Related IDs** | G1, R12, E4 |

## Purpose
Maps all LLM call sites, observability stack (OpenTelemetry), and ownership of quality/cost.

## Content
### 1. LLM Call Sites
| Call Site | Purpose | Model | Prompt ID | Owner |
|---|---|---|---|---|
| `rag.sop_qa` | Policy Q&A synthesis | `gemini-2.5-flash` | `PRM-SOP-QA-v1.0` | AI Engineer |
| `agent.triage` | Intent & parameter extraction | `gemini-2.5-flash` | `PRM-TRIAGE-v1.0` | AI Engineer |

### 2. Interface Notes
| Interface | Other Skill | What This Skill Provides | What It Expects |
|---|---|---|---|
| LLM / RAG / Agent | Skills 02 & 03 | Trace-to-version linking, online scores, cost actuals | Prompt registry, golden sets, approval policies |
| Security | Skill 07 | PII-redacted traces (`O3`) | Data policy (`S6`), DLP detections (`S9`) |
| SRE | Skill 08 | LLM quality/cost alerts (`O10`) | Incident process (`E6`), SLOs (`E2`) |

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
| 1.0.0 | 2026-12-08 | AI Engineer & PO | Initial baseline generated from Prompt Kit. |
