# Quality Control Prompt — Phase 01: Security Hardening & Isolation Verification

```markdown
Execute **Security Hardening & Isolation Verification** for **Phase 01: Evaluation, Risk & Reliability First** of CommerceOps MCP.

## Instructions
Audit Phase 01 artifacts against `S2`, `S4`, `S5`, `B5`, and `R8`. Verify `FORCE RLS`, server-side RBAC, `<untrusted_data>` delimiters, PII redaction (`O3`), and zero secrets (`Gitleaks`).

## Output Required
1. Structured checklist of Pass / Fail / Action-Required items with exact file paths and test outputs.
2. Zero fabricated results — if a check cannot run in the current environment, mark it `[UNVERIFIED — reason]`.
```
