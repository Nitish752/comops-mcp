# CommerceOps MCP — Milestones, Tasks, User Stories, Acceptance Criteria, Tests & Evidence
**Version:** 1.0.0 | **Last Updated:** 2026-12-08 | **Owner:** TPM / Tech Lead

## Phase 00: Foundation & Governance
### `MS-00-01`: Project Charter, Requirements & Risk Baseline
- **Tasks:** `TASK-001` Finalize `P1`–`P5` & `P12`; `TASK-002` Register initial `[ASSUMPTION]` & `TBD` items.
- **User Story `US-001`:** As the Founder, I want approved scope, risk tiers, and RACI ownership before engineering begins so no unowned decisions block later phases.
  - **Acceptance Criteria (`AC-001`):** `P1`–`P5` complete, zero empty docs, all assumptions tagged `[ASSUMPTION]`.
  - **Test Case (`TEST-DOC-001`):** Run documentation completeness & cross-link audit (`audit/01`).
  - **Evidence (`EVID-001`):** Signed `GATE-P0-01` entry in `P7-DECISION-LOG.md`.

### `MS-00-02`: Traceability, Repository & Prompt System Setup
- **Tasks:** `TASK-003` Initialize `repo-starter/` structure & GitHub branch protection; `TASK-004` Verify Google AI Studio prompt kit.
- **User Story `US-002`:** As a Developer, I want a runnable repo skeleton and self-contained prompts so I can start Phase 00/01 immediately.
  - **Acceptance Criteria (`AC-002`):** `npm ci && npm run typecheck` passes in `repo-starter/`; all prompt files present.
  - **Test Case (`TEST-DEV-001`):** Fresh clone build & lint check in CI.
  - **Evidence (`EVID-002`):** Green CI run link + `audit/02-FINAL-READINESS-AND-PACKAGE-AUDIT.md`.

## Phase 01: Evaluation, Risk & Reliability First
### `MS-01-01`: Golden Evaluation Datasets & Metrics (`G6`, `R9`, `A7`)
- **Tasks:** `TASK-011` Curate 50+ commerce Q&A / unanswerable / adversarial RAG cases; `TASK-012` Curate 30+ agent tool-selection & injection test cases; `TASK-013` Define judge calibration & abstention thresholds (`R7`).
- **User Story `US-011`:** As an AI Engineer, I want versioned golden datasets before writing prompts so every change is measured objectively.
  - **Acceptance Criteria (`AC-011`):** Golden sets v1.0 committed in `evals/` with answerable, unanswerable, and injection slices.
  - **Test Case (`TEST-EVAL-001`):** Automated schema & split validation on golden dataset files.
  - **Evidence (`EVID-011`):** Dataset manifest & baseline plan signed by independent reviewer (`GATE-P1-01`).

### `MS-01-02`: Security, Reliability & Cloud Foundation Targets (`S1`, `E1`, `E2`, `D1`, `C1`, `P4`)
- **Tasks:** `TASK-014` Quantify `P4` release gates & `E2` SLIs/SLOs; `TASK-015` Classify data classes & provider terms (`G9`, `S6`).
- **User Story `US-012`:** As an SRE/Security Lead, I want measurable SLOs and data-handling rules agreed before architecture design.
  - **Acceptance Criteria (`AC-012`):** Every `P4` gate has numeric threshold, measurement source, and named approver.
  - **Test Case (`TEST-DOC-002`):** Cross-skill target consistency check (`P4` == `E2` == `G6` == `R9`).
  - **Evidence (`EVID-012`):** `GATE-P1-01` sign-off in `P7` & `P9`.

## Phase 02: Architecture, Security & IaC Design
### `MS-02-01`: Backend Architecture, OpenAPI & RLS Data Model (`B1`–`B5`, `ADR-001`..`008`)
- **Tasks:** `TASK-021` Finalize `B3` `openapi.yaml` & Zod MCP contracts; `TASK-022` Design PostgreSQL 16 + `pgvector` + `FORCE RLS` schema (`B4`, `sql/001_init_rls.sql`); `TASK-023` Finalize OAuth 2.1 + RBAC design (`B5`).
- **User Story `US-021`:** As a Backend Engineer, I want an approved OpenAPI spec and fail-closed RLS schema before implementing endpoints.
  - **Acceptance Criteria (`AC-021`):** `openapi.yaml` validates with zero errors; every tenant table has `FORCE ROW LEVEL SECURITY`.
  - **Test Case (`TEST-DB-001`):** Migration dry-run + RLS policy inspection test.
  - **Evidence (`EVID-021`):** `ADR-001`, `ADR-002`, `ADR-007` approved.

### `MS-02-02`: AI, RAG & Agent Safety Design (`G1`–`G9`, `R2`–`R8`, `A2`–`A8`)
- **Tasks:** `TASK-024` Define `A3` Tool Catalog & `A4` `L-B` Approval Policy; `TASK-025` Design `R3`/`R5`/`R8` ingestion & pre-retrieval ACLs; `TASK-026` Define `G3` structured schemas & `G5` fallback chains.
- **User Story `US-022`:** As a Product Owner, I want every write tool gated by `L-B` human approval and pre-retrieval tenant ACLs.
  - **Acceptance Criteria (`AC-022`):** All write tools mapped to `L-B`; 0 tools execute with elevated service-role bypass.
  - **Test Case (`TEST-SEC-002`):** Static design review against `S5` AI Security checklist.
  - **Evidence (`EVID-022`):** Signed `A3`, `A4`, `R8` design docs.

### `MS-02-03`: Threat Model, Cloud IaC & CI/CD Pipeline (`S2`–`S6`, `C1`–`C12`, `D2`–`D6`, `O1`–`O4`)
- **Tasks:** `TASK-027` Complete `S2` STRIDE + `S5` OWASP LLM Threat Model; `TASK-028` Author Terraform IaC (`C9`); `TASK-029` Configure GitHub Actions CI (`D3`) + OTel PII redaction (`O2`, `O3`).
- **User Story `US-023`:** As a Security/Cloud Lead, I want IaC, CI security gates, and threat mitigations in place before feature coding.
  - **Acceptance Criteria (`AC-023`):** `terraform validate` passes; CI runs lint, typecheck, Gitleaks, Trivy, and unit tests.
  - **Test Case (`TEST-CI-001`):** Trigger PR check in GitHub Actions.
  - **Evidence (`EVID-023`):** `GATE-P2-01` approval record.

## Phase 03: Core Build, Integrations & Continuous Evaluation
### `MS-03-01`: Multi-Tenant Core, Auth, RLS & Immutable Audit Log
- **Tasks:** `TASK-031` Implement `withTenantContext` DB wrapper (`FORCE RLS`); `TASK-032` Implement OAuth 2.1/API key middleware + RBAC; `TASK-033` Implement append-only `audit_logs` service.
- **User Story `US-031`:** As a Merchant Admin, I want my tenant's data strictly isolated and every action audited so no other tenant can view or mutate my store.
  - **Acceptance Criteria (`AC-031`):** Queries without `app.current_tenant_id` fail closed; cross-tenant read returns 0 rows.
  - **Test Case (`TEST-SEC-001`):** Automated multi-tenant RLS isolation integration test suite.
  - **Evidence (`EVID-031`):** `TEST-SEC-001` pass report (0 leaks).

### `MS-03-02`: MCP Server, Tool Contracts & Shopify Connector (`B7`, `B8`, `A3`)
- **Tasks:** `TASK-034` Implement MCP Streamable HTTP/SSE transport & Zod tool registry; `TASK-035` Implement Shopify adapter (orders, inventory, catalog, refunds) with circuit breaker & idempotency; `TASK-036` Implement BullMQ webhook sync & DLQ.
- **User Story `US-032`:** As an AI Assistant user, I want to query live Shopify orders/inventory via MCP tools reliably and safely.
  - **Acceptance Criteria (`AC-032`):** Contract tests pass against Shopify mock/sandbox; duplicate write requests return idempotent response.
  - **Test Case (`TEST-INT-001`, `TEST-REL-002`):** Contract + idempotency + circuit-breaker tests.
  - **Evidence (`EVID-032`):** CI integration test artifacts.

### `MS-03-03`: Scoped RAG Pipeline & Baseline Evaluation (`R3`–`R9`, `G2`, `G6`)
- **Tasks:** `TASK-037` Build SOP ingestion & chunking pipeline with `role_acl` metadata; `TASK-038` Implement hybrid `pgvector` + `tsvector` RRF search with pre-filter; `TASK-039` Implement citation verifier & abstention (`R7`), run naive baseline & log experiments.
- **User Story `US-033`:** As a Support Ops user, I want policy answers grounded in my store's SOPs with exact citations and honest abstention when unsure.
  - **Acceptance Criteria (`AC-033`):** `MET-RAG-001` >= 90%, `MET-RAG-002` >= 95%, `MET-RAG-003` within target on Golden Set v1.
  - **Test Case (`TEST-RAG-001`, `TEST-RAG-002`):** Automated RAG eval suite in CI.
  - **Evidence (`EVID-033`):** Baseline & experiment log in `R9`/`G6`.

### `MS-03-04`: Governed Agent Approvals, Limits, Kill Switch & OTel (`A4`–`A8`, `O2`–`O10`)
- **Tasks:** `TASK-040` Build `L-B` Approval Queue API & expiry worker; `TASK-041` Build Redis Pub/Sub Kill Switch & per-tenant spend/step caps; `TASK-042` Wire OTel tracing with PII redaction (`O3`) & `E11` runbooks.
- **User Story `US-034`:** As a Merchant Risk Owner, I want to approve/reject write actions and hit an instant kill switch if an agent misbehaves.
  - **Acceptance Criteria (`AC-034`):** Kill switch halts all tool execution in < 5s; unapproved `L-B` tool call is blocked and queued.
  - **Test Case (`TEST-AGT-003`, `TEST-LLM-004`, `TEST-SEC-004`):** Approval gate, budget cap, kill-switch, and PII redaction tests.
  - **Evidence (`EVID-034`):** `GATE-P3-01` sign-off.

## Phase 04: Hardening, Red-Teaming, Load & Recovery Drills
### `MS-04-01`: Security Red-Teaming & Cross-Tenant Leakage Audit (`S8`, `R8`, `A5`)
- **Tasks:** `TASK-043` Run cross-tenant leakage suite across SQL, Redis, and RAG (`R8`); `TASK-044` Execute AI red-team suite (indirect injection via product/ticket text, tool misuse, PII exfiltration).
- **User Story `US-041`:** As a Security Reviewer, I want proof that injection and cross-tenant attacks fail before production launch.
  - **Acceptance Criteria (`AC-041`):** 0 cross-tenant leaks (`MET-SEC-001`); 100% of critical/high red-team findings fixed or risk-accepted with expiry.
  - **Test Case (`TEST-AI-002`, `TEST-SEC-001`):** Red-team & isolation suite execution.
  - **Evidence (`EVID-041`):** Signed `S8` Red-Team Report.

### `MS-04-02`: Load Testing, Chaos & Backup/Rollback Drills (`E8`, `E9`, `C8`, `D7`, `D11`)
- **Tasks:** `TASK-045` Execute k6 load/soak/spike tests against `E2` SLOs; `TASK-046` Rehearse Cloud SQL restore (`C8`) & failed-migration rollback (`D11`); `TASK-047` Rehearse `O13`/`S10`/`E6` incident & kill-switch drills.
- **User Story `US-042`:** As an SRE Lead, I want rehearsed proof that backups restore, rollbacks work, and latency holds under peak load.
  - **Acceptance Criteria (`AC-042`):** p95 < 400ms (read), < 3.5s (LLM/RAG); RPO <= 15m, RTO <= 60m verified in drill.
  - **Test Case (`TEST-REL-001`, `TEST-DR-001`):** Load test + Game Day drill logs.
  - **Evidence (`EVID-042`):** Dated drill tables in `C8`, `E8`, `E9`.

### `MS-04-03`: Production Readiness Review (`E10`)
- **Tasks:** `TASK-048` Audit all `E10` checklist items & `P4` gates with independent reviewer.
- **User Story `US-043`:** As the Founder, I want an independent Production Readiness Review before approving launch.
  - **Acceptance Criteria (`AC-043`):** Every `E10` item = Yes with evidence (or written risk acceptance with expiry).
  - **Test Case (`TEST-PRR-001`):** `E10` gate audit.
  - **Evidence (`EVID-043`):** Signed `GATE-P4-01`.

## Phase 05: Staged Launch & Go/No-Go
### `MS-05-01`: Canary Deployment & Heightened Monitoring (`D5`, `D7`, `O11`)
- **Tasks:** `TASK-051` Deploy 5% -> 25% -> 100% canary with 100% trace sampling (`O2`); `TASK-052` Monitor error budget & alerts during 48h watch window.
- **User Story `US-051`:** As a Release Manager, I want a staged canary rollout so any regression is caught before 100% traffic exposure.
  - **Acceptance Criteria (`AC-051`):** Zero SLO burn alerts, zero P1/P2 incidents during canary watch.
  - **Test Case (`TEST-REL-003`):** Synthetic canary probe suite.
  - **Evidence (`EVID-051`):** Canary telemetry snapshot in `P9`.

### `MS-05-02`: Final Go/No-Go Sign-Off & Docs Finalization (`P9`, `P10`, `P11`, `R13`)
- **Tasks:** `TASK-053` Publish `P9` Release Record, `P10`/`R13` System Cards with measured scores, and `P11` User Guide.
- **User Story `US-052`:** As the Founder, I want formal Go/No-Go sign-off and accurate customer-facing docs at launch.
  - **Acceptance Criteria (`AC-052`):** Non-builder approver signs `GATE-P5-01`.
  - **Test Case (`TEST-DOC-003`):** Final release audit.
  - **Evidence (`EVID-052`):** Signed `P9` Release Record.

## Phase 06: Operations, Maintenance & AIOps Gate
### `MS-06-01`: Weekly/Monthly/Quarterly Ops Cadence (`O14`, `E7`, `S12`, `C11`)
- **Tasks:** `TASK-061` Run weekly failure review feeding golden sets (`O7`); `TASK-062` Run monthly cost/alert/vulnerability review & quarterly restore/red-team/access reviews.
- **User Story `US-061`:** As an Ops/SRE Lead, I want continuous quality, cost, and security hygiene after launch.
  - **Acceptance Criteria (`AC-061`):** Monthly ops reports & quarterly drill logs recorded.
  - **Test Case (`TEST-OPS-001`):** Quarterly audit check.
  - **Evidence (`EVID-061`):** `O14` monthly reports & `E7` postmortems.

### `MS-06-02`: AIOps Entry Gate Re-Evaluation (`AO1`)
- **Tasks:** `TASK-063` Evaluate `AO1` entry gate (a)–(d) after 30+ days of stable SRE baseline & production history.
- **User Story `US-062`:** As an SRE Lead, I want an evidence-based decision on whether AIOps is justified.
  - **Acceptance Criteria (`AC-062`):** `AO1` updated with measured alert/toil data; remain deferred if gate fails.
  - **Test Case (`TEST-OPS-002`):** `AO1` entry gate checklist.
  - **Evidence (`EVID-062`):** Updated `AO1` decision record.
