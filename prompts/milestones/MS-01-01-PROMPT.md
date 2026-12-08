# Milestone Implementation Prompt — MS-01-01: Golden Evaluation Datasets & Metrics
**Phase:** 01 | **Tasks:** TASK-011, TASK-012, TASK-013 | **User Story:** `US-011`

```markdown
Implement **MS-01-01: Golden Evaluation Datasets & Metrics** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-011` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** G6, R7, R9, A7

## Implementation Requirements
Create `evals/llm_golden_v1.jsonl`, `evals/rag_golden_v1.jsonl` (60+ cases incl. unanswerable/injection), `evals/agent_tasks_v1.jsonl` (35+ tasks) + schema validator script.

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-011`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
