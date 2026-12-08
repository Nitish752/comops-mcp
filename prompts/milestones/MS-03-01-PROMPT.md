# Milestone Implementation Prompt — MS-03-01: Multi-Tenant Core, Auth, RLS & Immutable Audit Log
**Phase:** 03 | **Tasks:** TASK-031, TASK-032, TASK-033 | **User Story:** `US-031`

```markdown
Implement **MS-03-01: Multi-Tenant Core, Auth, RLS & Immutable Audit Log** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-031` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** B4, B5, S4, A8, repo-starter/src/db/tenant.ts

## Implementation Requirements
Implement `withTenantContext()` transaction wrapper, OAuth/API-key auth + RBAC middleware, append-only `audit_logs`, and pass `TEST-SEC-001` (0 leaks).

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-031`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
