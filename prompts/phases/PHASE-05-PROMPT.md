# Implementation Prompt — Phase 05: Staged Launch & Go/No-Go
**Epics:** EPIC-07 | **Milestones:** MS-05-01, MS-05-02 | **Exit Gate:** `GATE-P5-01`

Copy and paste this prompt into Google AI Studio after loading `prompts/00-MASTER-GOOGLE-AI-STUDIO-PROMPT.md`:

```markdown
Execute **Phase 05: Staged Launch & Go/No-Go** for CommerceOps MCP.

## 1. Context & Authoritative Docs
Read: D5, D7, O2, O11, P9, P10, P11, R13, E10, plus `planning/02-MILESTONES-TASKS-STORIES.md` and `planning/03-REQUIREMENTS-TRACEABILITY-MATRIX.md`.

## 2. Phase 05 Objective
Execute 5%->25%->100% canary rollout with 100% trace sampling, finalize P9/P10/P11/R13 with measured metrics, obtain Founder Go sign-off.

## 3. Milestones to Execute in Order
Execute each milestone prompt sequentially (`prompts/milestones/MS-05-*.md`):
- MS-05-01, MS-05-02

## 4. Mandatory Exit Gate (`GATE-P5-01`)
Before declaring Phase 05 complete:
1. Run all 5 Quality Control prompts in `prompts/quality-control/PHASE-05-*.md`.
2. Record all test/drill outputs as evidence (`EVID-*`) — never fabricate results.
3. Update `docs/00-core/P12-PROJECT-STATE.md` and `docs/00-core/P7-DECISION-LOG.md`.
4. Present `GATE-P5-01` summary to the Project Owner for approval, then follow `prompts/handoffs/` to Phase 6.
```
