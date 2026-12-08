# Milestone Implementation Prompt — MS-02-03: Threat Model, Cloud IaC & CI/CD Pipeline
**Phase:** 02 | **Tasks:** TASK-027, TASK-028, TASK-029 | **User Story:** `US-023`

```markdown
Implement **MS-02-03: Threat Model, Cloud IaC & CI/CD Pipeline** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-023` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** S2-S6, C1-C12, D2-D6, O1-O4

## Implementation Requirements
Author Terraform modules (`infra/terraform/`), validate GitHub Actions CI (`D3` + Gitleaks + Trivy), and configure OTel PII-redacting exporter (`O2`, `O3`).

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-023`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
