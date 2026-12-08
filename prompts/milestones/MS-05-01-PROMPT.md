# Milestone Implementation Prompt — MS-05-01: Canary Deployment & Heightened Monitoring
**Phase:** 05 | **Tasks:** TASK-051, TASK-052 | **User Story:** `US-051`

```markdown
Implement **MS-05-01: Canary Deployment & Heightened Monitoring** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-051` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** D5, D7, O2, O11, E4

## Implementation Requirements
Deploy 5%->25%->100% canary to production Cloud Run with 100% trace sampling; monitor 48h watch window with zero Sev-1/2 incidents.

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-051`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
