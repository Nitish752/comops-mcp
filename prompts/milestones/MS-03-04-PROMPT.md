# Milestone Implementation Prompt — MS-03-04: Governed Agent Approvals, Limits, Kill Switch & OTel
**Phase:** 03 | **Tasks:** TASK-040, TASK-041, TASK-042 | **User Story:** `US-034`

```markdown
Implement **MS-03-04: Governed Agent Approvals, Limits, Kill Switch & OTel** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-034` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** A4-A8, O2-O10, ADR-008, E11

## Implementation Requirements
Implement `L-B` approval queue endpoints, Redis Pub/Sub `<5s` kill switch, per-tenant daily spend/step caps, OTel PII redaction, and pass `TEST-AGT-003`/`TEST-LLM-004`.

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-034`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
