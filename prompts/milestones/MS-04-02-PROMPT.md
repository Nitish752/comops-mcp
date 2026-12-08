# Milestone Implementation Prompt — MS-04-02: Load Testing, Chaos & Backup/Rollback Drills
**Phase:** 04 | **Tasks:** TASK-045, TASK-046, TASK-047 | **User Story:** `US-042`

```markdown
Implement **MS-04-02: Load Testing, Chaos & Backup/Rollback Drills** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-042` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** E8, E9, C8, D7, D11, O13, S10

## Implementation Requirements
Run k6 load/spike tests against `E2` SLOs; execute Cloud SQL PITR restore drill (`C8`), migration rollback drill (`D11`), and kill-switch/incident rehearsal.

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-042`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
