# Implementation Prompt — Phase 03: Core Build, Integrations & Eval
**Epics:** EPIC-02..06 | **Milestones:** MS-03-01..MS-03-04 | **Exit Gate:** `GATE-P3-01`

Copy and paste this prompt into Google AI Studio after loading `prompts/00-MASTER-GOOGLE-AI-STUDIO-PROMPT.md`:

```markdown
Execute **Phase 03: Core Build, Integrations & Eval** for CommerceOps MCP.

## 1. Context & Authoritative Docs
Read: B6-B9, G2, R3-R9, A2-A8, O4-O9, D7-D8, E11, plus `planning/02-MILESTONES-TASKS-STORIES.md` and `planning/03-REQUIREMENTS-TRACEABILITY-MATRIX.md`.

## 2. Phase 03 Objective
Implement RLS DB layer, OAuth/RBAC, MCP Server + Shopify adapter + BullMQ, Scoped RAG + baseline evals, L-B Approval Queue, Redis Kill Switch, OTel PII redaction.

## 3. Milestones to Execute in Order
Execute each milestone prompt sequentially (`prompts/milestones/MS-03-*.md`):
- MS-03-01..MS-03-04

## 4. Mandatory Exit Gate (`GATE-P3-01`)
Before declaring Phase 03 complete:
1. Run all 5 Quality Control prompts in `prompts/quality-control/PHASE-03-*.md`.
2. Record all test/drill outputs as evidence (`EVID-*`) — never fabricate results.
3. Update `docs/00-core/P12-PROJECT-STATE.md` and `docs/00-core/P7-DECISION-LOG.md`.
4. Present `GATE-P3-01` summary to the Project Owner for approval, then follow `prompts/handoffs/` to Phase 4.
```
