# Implementation Prompt — Phase 01: Evaluation, Risk & Reliability First
**Epics:** EPIC-01 | **Milestones:** MS-01-01, MS-01-02 | **Exit Gate:** `GATE-P1-01`

Copy and paste this prompt into Google AI Studio after loading `prompts/00-MASTER-GOOGLE-AI-STUDIO-PROMPT.md`:

```markdown
Execute **Phase 01: Evaluation, Risk & Reliability First** for CommerceOps MCP.

## 1. Context & Authoritative Docs
Read: G1, G6, G9, R1, R7, R9, A1, A7, S1, S6, E1, E2, P4, plus `planning/02-MILESTONES-TASKS-STORIES.md` and `planning/03-REQUIREMENTS-TRACEABILITY-MATRIX.md`.

## 2. Phase 01 Objective
Create `evals/llm_golden_v1.jsonl`, `evals/rag_golden_v1.jsonl`, `evals/agent_tasks_v1.jsonl`; lock measurable SLOs & P4 gates; verify ZDR terms.

## 3. Milestones to Execute in Order
Execute each milestone prompt sequentially (`prompts/milestones/MS-01-*.md`):
- MS-01-01, MS-01-02

## 4. Mandatory Exit Gate (`GATE-P1-01`)
Before declaring Phase 01 complete:
1. Run all 5 Quality Control prompts in `prompts/quality-control/PHASE-01-*.md`.
2. Record all test/drill outputs as evidence (`EVID-*`) — never fabricate results.
3. Update `docs/00-core/P12-PROJECT-STATE.md` and `docs/00-core/P7-DECISION-LOG.md`.
4. Present `GATE-P1-01` summary to the Project Owner for approval, then follow `prompts/handoffs/` to Phase 2.
```
