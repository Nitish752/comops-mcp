# Milestone Implementation Prompt — MS-03-03: Scoped RAG Pipeline & Baseline Evaluation
**Phase:** 03 | **Tasks:** TASK-037, TASK-038, TASK-039 | **User Story:** `US-033`

```markdown
Implement **MS-03-03: Scoped RAG Pipeline & Baseline Evaluation** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-033` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** R3-R9, G2, G6

## Implementation Requirements
Implement SOP ingestion/chunking, hybrid `pgvector`+`tsvector` RRF with pre-retrieval ACLs, citation verifier + abstention (`R7`), run naive baseline & log experiments.

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-033`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
