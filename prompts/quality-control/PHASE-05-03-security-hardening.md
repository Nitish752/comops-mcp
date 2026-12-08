# Quality Control Prompt — Phase 05: Security Hardening & Isolation Verification

```markdown
Execute **Security Hardening & Isolation Verification** for **Phase 05: Staged Launch & Go/No-Go** of CommerceOps MCP.

## Instructions
Audit Phase 05 artifacts against `S2`, `S4`, `S5`, `B5`, and `R8`. Verify `FORCE RLS`, server-side RBAC, `<untrusted_data>` delimiters, PII redaction (`O3`), and zero secrets (`Gitleaks`).

## Output Required
1. Structured checklist of Pass / Fail / Action-Required items with exact file paths and test outputs.
2. Zero fabricated results — if a check cannot run in the current environment, mark it `[UNVERIFIED — reason]`.
```
