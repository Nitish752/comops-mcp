# Milestone Implementation Prompt — MS-02-02: AI, RAG & Agent Safety Design
**Phase:** 02 | **Tasks:** TASK-024, TASK-025, TASK-026 | **User Story:** `US-022`

```markdown
Implement **MS-02-02: AI, RAG & Agent Safety Design** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-022` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** G1-G9, R2-R8, A2-A8, ADR-003, ADR-006

## Implementation Requirements
Finalize Zod tool schemas (`A3`), `L-B` approval state machine (`A4`), hybrid `pgvector`+`tsvector` pre-filter SQL (`R5`, `R8`), and `<untrusted_data>` prompt templates (`G2`).

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-022`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
