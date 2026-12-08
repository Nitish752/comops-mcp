# CommerceOps MCP — Development Setup & Repository Guide
**Version:** 1.0.0 | **Last Updated:** 2026-12-08

## 1. Prerequisites
- Node.js `>= 22.0.0` (LTS)
- Docker & Docker Compose
- Git & GitHub CLI (`gh`)
- Google AI Studio account (or Gemini API key for Phase 03+)

## 2. Create & Connect GitHub Repository
```bash
# From the extracted package root:
cp -r repo-starter commerceops-mcp && cd commerceops-mcp
cp -r ../docs ../planning ../prompts ../audit .
git init -b main
git add .
git commit -m "chore: initial CommerceOps MCP baseline from prompt-kit package"
gh repo create commerceops-mcp --private --source=. --remote=origin --push
```
Configure branch protection on `main` per `docs/04-devops/D2-SOURCE-CONTROL-AND-BRANCHING.md` (require PR review + CI pass).

## 3. Local Environment Setup
```bash
cp .env.example .env
docker compose up -d postgres redis
npm ci
npm run typecheck
```
Apply the initial `FORCE RLS` schema to local PostgreSQL:
```bash
psql "$DATABASE_URL" -f sql/001_init_rls.sql
```

## 4. Import into Google AI Studio & Start Phase 00
1. Open **Google AI Studio** and paste `prompts/00-MASTER-GOOGLE-AI-STUDIO-PROMPT.md` into **System Instructions**.
2. Start with `prompts/phases/PHASE-00-PROMPT.md` and `prompts/milestones/MS-00-01-PROMPT.md`.
3. After each milestone, run the 5 prompts in `prompts/quality-control/PHASE-XX-*.md`.
4. Obtain Project Owner approval at each `GATE-PX-01` before running `prompts/handoffs/`.
