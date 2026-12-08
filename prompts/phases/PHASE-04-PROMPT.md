# Implementation Prompt — Phase 04: Hardening, Red-Teaming & Drills
**Epics:** EPIC-07 | **Milestones:** MS-04-01, MS-04-02, MS-04-03 | **Exit Gate:** `GATE-P4-01`

Copy and paste this prompt into Google AI Studio after loading `prompts/00-MASTER-GOOGLE-AI-STUDIO-PROMPT.md`:

```markdown
Execute **Phase 04: Hardening, Red-Teaming & Drills** for CommerceOps MCP.

## 1. Context & Authoritative Docs
Read: S8, S9, S10, E5, E8, E9, E10, C8, C14, D7, D11, O10, O13, plus `planning/02-MILESTONES-TASKS-STORIES.md` and `planning/03-REQUIREMENTS-TRACEABILITY-MATRIX.md`.

## 2. Phase 04 Objective
Execute cross-tenant leakage suite (0 leaks), AI red-team, k6 load tests, Cloud SQL PITR restore drill, migration rollback drill, and E10 PRR.

## 3. Milestones to Execute in Order
Execute each milestone prompt sequentially (`prompts/milestones/MS-04-*.md`):
- MS-04-01, MS-04-02, MS-04-03

## 4. Mandatory Exit Gate (`GATE-P4-01`)
Before declaring Phase 04 complete:
1. Run all 5 Quality Control prompts in `prompts/quality-control/PHASE-04-*.md`.
2. Record all test/drill outputs as evidence (`EVID-*`) — never fabricate results.
3. Update `docs/00-core/P12-PROJECT-STATE.md` and `docs/00-core/P7-DECISION-LOG.md`.
4. Present `GATE-P4-01` summary to the Project Owner for approval, then follow `prompts/handoffs/` to Phase 5.
```
