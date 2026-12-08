# Milestone Implementation Prompt — MS-02-01: Backend Architecture, OpenAPI & RLS Data Model
**Phase:** 02 | **Tasks:** TASK-021, TASK-022, TASK-023 | **User Story:** `US-021`

```markdown
Implement **MS-02-01: Backend Architecture, OpenAPI & RLS Data Model** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-021` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** B1-B5, openapi.yaml, sql/001_init_rls.sql, ADR-001, ADR-002, ADR-007

## Implementation Requirements
Finalize OpenAPI 3.1.0 spec, complete `FORCE ROW LEVEL SECURITY` SQL migrations for all tenant tables, and verify OAuth 2.1 + RBAC middleware design.

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-021`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
