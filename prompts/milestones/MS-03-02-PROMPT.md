# Milestone Implementation Prompt — MS-03-02: MCP Server, Tool Contracts & Shopify Connector
**Phase:** 03 | **Tasks:** TASK-034, TASK-035, TASK-036 | **User Story:** `US-032`

```markdown
Implement **MS-03-02: MCP Server, Tool Contracts & Shopify Connector** for CommerceOps MCP.

## Scope & References
- **User Story & AC:** See `US-032` in `planning/02-MILESTONES-TASKS-STORIES.md`.
- **Design Docs:** B1, B3, B7, B8, A3, repo-starter/src/mcp/tools.ts

## Implementation Requirements
Implement `@modelcontextprotocol/sdk` Streamable HTTP/SSE server, Shopify adapter with circuit breaker + idempotency, BullMQ webhook worker, and contract tests.

## Verification & Evidence
1. Write/update automated tests covering all Acceptance Criteria in `US-032`.
2. Run `npm run lint && npm run typecheck && npm test` (plus relevant eval/security scripts).
3. Record exact command output as evidence (`EVID-*`) and update `docs/00-core/P12-PROJECT-STATE.md`.
```
