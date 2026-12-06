# PROGRESS LOG — NetLab

Append a new entry at the bottom after every task. Never edit or delete old entries. The agent reads the last 5 entries at the start of each session.

## Entry template

```
### YYYY-MM-DD — Phase N — Task: <short title>
- Done: <what changed, in one or two lines>
- Files: <main files added or changed>
- Tests: <tests added; result of `npm run verify`>
- Decisions: <any decision made; link to Decision log entry if architecture changed>
- Skipped or deferred: <anything not done, and why>
- Open questions for the human: <questions, or "none">
- Next: <the next task>
```

## Entries

### 2026-12-06 — Planning — Task: Wave-1 documents written
- Done: AGENTS.md, PRD, ARCHITECTURE, AGENT_RULES_AND_GUARDRAILS, CODING_STANDARDS, PHASE_PLAN, DEFINITION_OF_DONE, PROGRESS_LOG, VTU_SYLLABUS_MAPPING created from the product blueprint.
- Files: `AGENTS.md`, `docs/*.md`
- Tests: not applicable (no code yet)
- Decisions: see ARCHITECTURE Decision log
- Skipped or deferred: SIMULATION_ENGINE_SPEC, PROTOCOL_MODULE_CONTRACT, DATA_MODEL, DESIGN_SYSTEM, TEST_STRATEGY, TEST_VECTORS and per-simulation specs are written later (see PHASE_PLAN).
- Open questions for the human: confirm the VTU syllabus scheme and year match `VTU_SYLLABUS_MAPPING.md`.
- Next: Phase 0, Task 1 — scaffold the project.

### 2026-12-06 — Phase 0 — Task: Initialize repo and project skeleton
- Done: Initialized git repo in `netlab/` (`phase-0-foundation` branch), pinned Node 24 (`.nvmrc`) and npm (`packageManager`), configured strict TypeScript, Vite + React + Tailwind v4 + React Router + Zustand, created the `src/` folder hierarchy from `ARCHITECTURE.md`, and added a responsive placeholder page.
- Files: `.gitignore`, `.nvmrc`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/vite-env.d.ts`, `src/index.css`, `src/main.tsx`, `src/app/App.tsx`, `src/{engine,protocols,renderer,features,content,ui,state,tests}/.gitkeep`
- Tests: `npm run typecheck` and `npm run build` pass (81.86 kB gzipped JS entry); `npm run verify` will be wired in Task 3.
- Decisions: Initialized git in `netlab/` on `phase-0-foundation` branch; using Tailwind v4 via `@tailwindcss/vite`.
- Skipped or deferred: `npm run verify` (Task 3), ESLint/Prettier (Task 2), `ARCHITECTURE.md` Decision log version table (Task 5, once all Phase 0 packages are installed).
- Open questions for the human: none
- Next: Phase 0, Task 2 — configure ESLint, Prettier, and architecture boundary lint rules.

### 2026-12-06 — Phase 0 — Task: Configure ESLint, Prettier, and boundary lint rules
- Done: Configured Prettier (`.prettierrc`, `.prettierignore`) and ESLint flat config (`eslint.config.js`) with `typescript-eslint` strict rules, `react-hooks`, `eslint-plugin-boundaries`, and explicit restrictions in `src/engine` and `src/protocols` blocking `react`/`react-dom`/`react-router`/`zustand`, UI/state/content/app imports, `window`/`document`/`localStorage`, and `Date.now()`/`Math.random()`. Proved all 7 rules fail on a temporary violating file, then deleted it.
- Files: `eslint.config.js`, `.prettierrc`, `.prettierignore`, `.gitignore`, `package.json`, `package-lock.json`, `src/app/App.tsx`, `src/index.css`
- Tests: Temporary violation test in `src/engine/` failed lint with 7/7 expected errors, then deleted. `npm run lint`, `npm run format:check`, `npm run typecheck`, and `npm run build` all pass.
- Decisions: Pinned `typescript@^5.9.0` for compatibility with `typescript-eslint@8.74.0`; excluded `docs/` and `AGENTS.md` from Prettier formatting to respect `AGENT_RULES` rule 20.
- Skipped or deferred: `npm run verify` (Task 3).
- Open questions for the human: none
- Next: Phase 0, Task 3 — add `npm run verify`, Vitest unit test, and Testing Library component test.

### 2026-12-06 — Phase 0 — Task: Add verify script and initial tests
- Done: Configured Vitest with separate `node` (`engine-and-protocols`) and `jsdom` (`ui-and-app`) projects, added `npm run test` and `npm run verify` (`lint && typecheck && test && build`), added pure `computeEvenParityBit` unit tests (known-answer + invalid-bit edge case + Node-environment check) in `src/engine/parity.test.ts`, and added `App` component test querying by `role` in `src/app/App.test.tsx`.
- Files: `vitest.config.ts`, `src/tests/setup.ts`, `src/engine/parity.ts`, `src/engine/parity.test.ts`, `src/app/App.test.tsx`, `package.json`, `package-lock.json`
- Tests: `src/engine/parity.test.ts` (5 tests in Node) and `src/app/App.test.tsx` (1 test in jsdom); `npm run verify` passed (6/6 tests, lint, typecheck, build) and `npm run format:check` passed.
- Decisions: Used Vitest `projects` to isolate `src/engine` and `src/protocols` to `node` while running UI/app tests in `jsdom`.
- Skipped or deferred: Playwright + axe smoke test (Task 4).
- Open questions for the human: none
- Next: Phase 0, Task 4 — add Playwright + axe smoke test and bundle size budget check.
