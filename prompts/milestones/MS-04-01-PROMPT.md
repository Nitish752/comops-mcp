# Milestone Implementation Prompt — MS-04-01: Security Red-Teaming & Cross-Tenant Leakage Audit
**Phase:** 04 | **Tasks:** TASK-043, TASK-044 | **User Story:** `US-041`

```markdown
Implement **MS-04-01: Security Red-Teaming & Cross-Tenant Leakage Audit** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-041` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** S8, R8, A5, S5

## Implementation Requirements
Execute full `TEST-SEC-001` cross-tenant suite (SQL/Redis/RAG) and `TEST-AI-002` AI red-team (indirect injection, tool misuse, PII exfiltration); achieve 0 leaks.

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-041`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
