# Implementation Prompt — Phase 02: Architecture, Security & IaC Design
**Epics:** EPIC-02..06 | **Milestones:** MS-02-01, MS-02-02, MS-02-03 | **Exit Gate:** `GATE-P2-01`

Copy and paste this prompt into Google AI Studio after loading `prompts/00-MASTER-GOOGLE-AI-STUDIO-PROMPT.md`:

```markdown
Execute **Phase 02: Architecture, Security & IaC Design** for CommerceOps MCP.

## 1. Context & Authoritative Docs
Read: B1-B5, openapi.yaml, ADR-001..008, S2-S5, C1-C12, D2-D6, O1-O4, plus `planning/02-MILESTONES-TASKS-STORIES.md` and `planning/03-REQUIREMENTS-TRACEABILITY-MATRIX.md`.

## 2. Phase 02 Objective
Finalize `openapi.yaml`, `sql/001_init_rls.sql`, Terraform IaC in `infra/terraform/`, GitHub Actions CI, and STRIDE/OWASP-LLM Threat Model.

## 3. Milestones to Execute in Order
Execute each milestone prompt sequentially (`prompts/milestones/MS-02-*.md`):
- MS-02-01, MS-02-02, MS-02-03

## 4. Mandatory Exit Gate (`GATE-P2-01`)
Before declaring Phase 02 complete:
1. Run all 5 Quality Control prompts in `prompts/quality-control/PHASE-02-*.md`.
2. Record all test/drill outputs as evidence (`EVID-*`) — never fabricate results.
3. Update `docs/00-core/P12-PROJECT-STATE.md` and `docs/00-core/P7-DECISION-LOG.md`.
4. Present `GATE-P2-01` summary to the Project Owner for approval, then follow `prompts/handoffs/` to Phase 3.
```
