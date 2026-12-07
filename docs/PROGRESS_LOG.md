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

### 2026-12-06 — Phase 0 — Task: Add Playwright + axe smoke test and bundle budget check
- Done: Installed `@playwright/test` and `@axe-core/playwright` (Chromium only), configured `playwright.config.ts` against `vite preview` on port 4173, added `tests/e2e/smoke.spec.ts` checking `360px` and `1440px` viewports for render, no horizontal scroll, and zero serious/critical axe violations, and added `scripts/check-bundle-budget.mjs` (`npm run budget`) enforcing the `150 kB` gzipped initial JS entry limit. Note: `src/engine/parity.ts` from Task 3 is a placeholder to prove the test setup; SIM-05 in Phase 3 will replace or absorb it.
- Files: `playwright.config.ts`, `tests/e2e/smoke.spec.ts`, `scripts/check-bundle-budget.mjs`, `package.json`, `package-lock.json`
- Tests:
  - Bundle budget: proved failure when temporarily set to `10 kB` (`79.13 kB > 10 kB`), restored to `150 kB`, and `npm run budget` passed (`79.13 kB <= 150 kB`).
  - `npm run test:e2e`: both Chromium tests (`mobile-360` and `desktop-1440`) passed (`ok 1`, `ok 2`); on Windows inside the sandbox, Playwright's `webServer` teardown did not close the pipe cleanly after the tests passed.
  - `npm run verify` and `npm run format:check`: running after final `playwright.config.ts` edit.
- Decisions: Chromium-only in Phase 0; `test:e2e` and `budget` kept separate from `npm run verify`.
- Skipped or deferred: WebKit/Firefox Playwright projects (Phase 8); CI workflow and Vercel deploy (Task 5).
- Open questions for the human: `AGENTS.md` command table does not yet list `npm run budget` (want me to add it in Task 5?).
- Next: Phase 0, Task 5 — add GitHub Actions CI workflow, update `docs/ARCHITECTURE.md` Decision log & `AGENTS.md`, and deploy.

### 2026-12-07 — Phase 0 — Task: Add CI workflow, update docs, and prepare Vercel deploy
- Done: Confirmed `debug.log` is absent from workspace and git history; verified `npm run test:e2e` exits cleanly with code 0 outside the sandbox (`2 passed (5.8s)`). Added `.gitattributes` (`* text=auto eol=lf`), set Prettier `endOfLine: "lf"`, created `.github/workflows/ci.yml` (Ubuntu, Node from `.nvmrc`, `npm ci`, `verify`, `budget`, Chromium Playwright + `test:e2e`), created `vercel.json` with SPA rewrite, updated `docs/ARCHITECTURE.md` Decision log with exact installed versions and Phase 0 decisions, and added `npm run budget` to `AGENTS.md` command table.
- Files: `.gitattributes`, `.prettierrc`, `.github/workflows/ci.yml`, `vercel.json`, `docs/ARCHITECTURE.md`, `AGENTS.md`, `docs/PROGRESS_LOG.md`
- Tests: `npm run verify`, `npm run format:check`, `npm run budget`, and `npm run test:e2e` all pass.
- Decisions: See `docs/ARCHITECTURE.md` Decision log (2026-12-06 entries).
- Skipped or deferred: GitHub repo creation, push, Vercel import, and merging `phase-0-foundation` into `main` (awaiting human steps & confirmation).
- Open questions for the human: follow GitHub + Vercel setup instructions to deploy and verify on phone and laptop.
- Next: Push `main` and `phase-0-foundation`, import into Vercel, verify live preview, and merge `phase-0-foundation` into `main` on human approval.

### 2026-12-07 — Phase 0 Summary — Phase 0 accepted
- Done: Completed Phase 0 Foundation — initialized Git (`netlab/`), pinned Node 24 & npm, configured strict TypeScript + Vite + React + Tailwind v4 + React Router + Zustand, enforced ESLint/Prettier + `engine`/`protocols` architecture boundary rules, added `npm run verify` (Vitest Node + jsdom + Testing Library), Playwright + axe smoke tests (`360px` & `1440px`), `150 kB` gzipped bundle budget (`npm run budget`), GitHub Actions CI, `vercel.json`, and updated `ARCHITECTURE.md` Decision log and `AGENTS.md`.
- Files: `docs/PHASE_PLAN.md`, `docs/PROGRESS_LOG.md` (summary), plus all Phase 0 foundation files (`e92f072..f2c1fb1`).
- Tests: `npm run verify`, `npm run format:check`, `npm run budget`, and `npm run test:e2e` all passing.
- Decisions: Phase 0 accepted; `Current phase` updated to Phase 1.
- Skipped or deferred: none
- Open questions for the human: awaiting `DESIGN_SYSTEM.md` before planning Phase 1.
- Next: Phase 1 — Design system and responsive shell (after receiving `DESIGN_SYSTEM.md`).

### 2026-12-07 — Phase 1 — Task: Tokens, theme persistence, and contrast check
- Done: Updated `docs/DESIGN_SYSTEM.md` (approved for Task 1) with `>= 3:1` `--border` values (`#586A80` dark, `#7B8A9B` light), `--border-subtle` for decorative dividers (`#2A3646` dark, `#C9D2DC` light), and the full `contrast` theme token table. Implemented `src/ui/tokens.css` (all 3 themes, L1–L7 layer colours, spacing/radius/type/motion tokens, `@theme inline`, `prefers-reduced-motion`), `src/state/persistence.ts` (versioned `localStorage` persistence with schema validation), `src/state/settingsStore.ts` (Zustand vanilla store + `prefers-color-scheme` fallback), and `index.html` (`viewport-fit=cover` + pre-paint `data-theme` inline script).
- Files: `docs/DESIGN_SYSTEM.md`, `src/ui/tokens.css`, `src/ui/tokens.test.ts`, `src/index.css`, `src/state/persistence.ts`, `src/state/persistence.test.ts`, `src/state/settingsStore.ts`, `src/state/settingsStore.test.ts`, `src/vite-env.d.ts`, `vitest.config.ts`, `index.html`
- Tests: `src/ui/tokens.test.ts` (6 contrast tests reading `src/ui/tokens.css` directly via `__TOKENS_CSS__`), `src/state/persistence.test.ts` (4 tests), `src/state/settingsStore.test.ts` (3 tests); `npm run verify` (19/19 tests), `npm run format:check`, and `npm run budget` (`79.13 kB <= 150 kB`) all pass.
- Decisions: Hand-written accessible primitives with zero new dependencies; `--border` adjusted to `>= 3:1` on both `--bg` and `--surface` with `--border-subtle` reserved for decorative dividers.
- Skipped or deferred: UI primitives (Tasks 2–3), App shell & routes (Task 4), `/styleguide` & multi-theme Playwright checks (Task 5).
- Open questions for the human: none
- Next: Phase 1, Task 2 — core UI primitives (`Button`, `Card`, `Badge`, `Toggle`/`SegmentedControl`, `ProgressRing`, `ProgressBar`).

### 2026-12-07 — Planning — Task: Adopt Basic v1 scope and update doc pointers
- Done: Read `docs/BASIC_V1_SCOPE.md` and replaced `docs/PHASE_PLAN.md`; added `docs/BASIC_V1_SCOPE.md` as item 1 in `AGENTS.md` read order, logged the Basic v1 scope decision in `docs/ARCHITECTURE.md`, and added one-line override pointers at the top of `docs/PRD.md` and `docs/VTU_SYLLABUS_MAPPING.md`.
- Files: `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/PRD.md`, `docs/VTU_SYLLABUS_MAPPING.md`, `docs/PROGRESS_LOG.md`
- Tests: not applicable (docs-only update; no code changed)
- Decisions: Basic v1 scope active (`docs/BASIC_V1_SCOPE.md`); Phase 1 remaining work consolidated into 2 tasks (Task 2 primitives, Task 3 shell and pages).
- Skipped or deferred: `/styleguide`, `ProgressRing`, `Tooltip`, `Skeleton`, search sheet, and tablet rail dropped from Phase 1 per Basic v1 `PHASE_PLAN.md`.
- Open questions for the human: awaiting approval of the 2-task Phase 1 plan to start Task 2.
- Next: Phase 1, Task 2 — Primitives (`Button`, `Card`, `Badge`, `SegmentedControl`, `ProgressBar`, `Tabs`, `Sheet`, `EmptyState`, `ErrorBoundaryFallback`).

### 2026-12-07 — Phase 1 — Task: Build Phase 1 UI primitives
- Done: Implemented 9 hand-written, token-only accessible primitives in `src/ui/` (`Button`, `Card`, `Badge`, `SegmentedControl`, `ProgressBar`, `Tabs`, `Sheet`, `EmptyState`, `ErrorBoundaryFallback`) with zero new dependencies. Added `afterEach(cleanup)` in `src/tests/setup.ts` and a temporary inspector preview trigger in `src/app/App.tsx` for Playwright `Sheet` verification.
- Files: `src/ui/{Button,Card,Badge,SegmentedControl,ProgressBar,Tabs,Sheet,EmptyState,ErrorBoundaryFallback}.{tsx,test.tsx}`, `src/tests/setup.ts`, `src/app/App.tsx`, `tests/e2e/sheet.spec.ts`
- Tests: 12 new component tests (31/31 total Vitest tests pass), `tests/e2e/sheet.spec.ts` (focus trap, Escape, focus restoration to trigger) + `tests/e2e/smoke.spec.ts` (3/3 Playwright tests pass), `npm run verify`, `npm run format:check`, and `npm run budget` (`80.61 kB <= 150 kB`) all pass.
- Decisions: Breakpoint for Task 3 shell confirmed by human — bottom tab bar below `768 px`, left sidebar from `768 px` up (no separate tablet layout).
- Skipped or deferred: App shell and 5 routes (Task 3).
- Open questions for the human: check `Sheet` drag handle on a real phone once Task 3 is deployed.
- Next: Phase 1, Task 3 — Responsive AppShell, 5 titled routes, Home dashboard with placeholder progress bars, and multi-theme Playwright checks at 360 px and 1440 px.

### 2026-12-07 — Phase 1 — Task: Responsive AppShell, 5 routes, Home dashboard, and multi-theme E2E
- Done: Removed temporary inspector-preview trigger from `App.tsx`. Implemented `AppShell.tsx` (single `<nav aria-label="Primary">` acting as fixed bottom tab bar with `safe-area-inset-bottom` below `768 px` and left sidebar from `768 px` up, `<header>` with `About NetLab` `Sheet` trigger and `SegmentedControl` theme switch, `<main>`), `HomePage.tsx` (5 placeholder module cards + `ProgressBar`s visibly labelled `Placeholder data`), `SectionStubPage.tsx`, `NavIcons.tsx`, and 5 routes (`/`, `/learn`, `/labs`, `/real-world`, `/practice`). Fixed `Sheet.tsx` to call `showModal()` without a static `open` attribute so Chromium's native modal focus trap works.
- Files: `src/app/{App,AppShell,HomePage,SectionStubPage,NavIcons}.tsx`, `src/app/App.test.tsx`, `src/ui/Sheet.tsx`, `tests/e2e/{smoke,sheet}.spec.ts`
- Tests: `npm run verify` (33/33 Vitest tests across 14 files, lint, typecheck, build), `npm run format:check`, `npm run budget` (`83.77 kB <= 150 kB`), and `npm run test:e2e` (5/5 Playwright tests: `360px` & `1440px` in `dark` & `light` across all 5 routes with zero horizontal scroll & zero serious/critical axe violations, plus `About NetLab` `Sheet` focus trap/Escape/focus-return) all pass.
- Decisions: Single `<nav aria-label="Primary">` responsive between bottom tab bar (`< 768 px`) and left sidebar (`>= 768 px`).
- Skipped or deferred: none
- Open questions for the human: verify the Vercel preview on a real phone (including the `About NetLab` `Sheet` drag handle) before accepting Phase 1.
- Next: Phase 1 acceptance and Phase 2 planning (`docs/DATA_MODEL.md`).

### 2026-12-07 — Phase 1 Summary — Phase 1 accepted
- Done: Completed Phase 1 (Basic v1) — design tokens (`dark`, `light`, `contrast`, L1–L7 layer colours) with `prefers-color-scheme` + pre-paint `data-theme` + versioned `localStorage` persistence, WCAG AA contrast test reading `src/ui/tokens.css`, 9 hand-written accessible primitives (`Button`, `Card`, `Badge`, `SegmentedControl`, `ProgressBar`, `Tabs`, `Sheet`, `EmptyState`, `ErrorBoundaryFallback`), responsive `AppShell` (bottom tab bar `< 768 px`, left sidebar `>= 768 px`), 5 titled routes, and Home dashboard with placeholder progress bars.
- Files: `docs/DESIGN_SYSTEM.md`, `docs/PHASE_PLAN.md`, `docs/PROGRESS_LOG.md`, `index.html`, `src/ui/*`, `src/state/*`, `src/app/*`, `tests/e2e/*`
- Tests: `npm run verify` (33/33 Vitest tests), `npm run format:check`, `npm run budget` (`83.77 kB <= 150 kB`), and `npm run test:e2e` (5/5 Playwright tests across `360px` & `1440px` in `dark` & `light` + `Sheet` focus trap/Escape) all passing.
- Decisions: Phase 1 accepted; `Current phase` updated to Phase 2; `phase-1-design-system` merged into `main`.
- Skipped or deferred: `/styleguide`, `ProgressRing`, `Tooltip`, `Skeleton`, search sheet, tablet rail (deferred per `BASIC_V1_SCOPE.md`).
- Open questions for the human: awaiting approval of `docs/DATA_MODEL.md` and the Phase 2 task plan.
- Next: Phase 2 — Syllabus lessons, checklist, and quiz (`docs/DATA_MODEL.md` + 4 tasks).

### 2026-12-07 — Phase 2 — Task: Schema, progress persistence & store, and quiz grader
- Done: Added typed syllabus/lesson/quiz schema and hand-written runtime guards & cross-entity validator (`src/content/schema.ts`), extended `PersistenceAdapter` and `localStoragePersistence` with versioned `netlab:progress` validation (`src/state/persistence.ts`), implemented `progressStore` (`toggleTopicComplete`, idempotent `markTopicComplete`, `recordQuizScore` with never-auto-uncomplete rule, `resetProgress`) in `src/state/progressStore.ts`, and implemented `gradeQuestion` for MCQ and numeric tolerance grading (`src/features/quiz/gradeQuiz.ts`).
- Files: `src/content/schema.ts`, `src/content/schema.test.ts`, `src/state/persistence.ts`, `src/state/persistence.test.ts`, `src/state/progressStore.ts`, `src/state/progressStore.test.ts`, `src/features/quiz/gradeQuiz.ts`, `src/features/quiz/gradeQuiz.test.ts`, `docs/PROGRESS_LOG.md`
- Tests: 21 new unit tests (54/54 total Vitest tests across 17 files); `npm run verify`, `npm run format:check`, and `npm run budget` (`84.04 kB <= 150 kB`) all pass.
- Decisions: Hand-written type guards with zero new dependencies; numeric grading applies a `1e-12` scaled IEEE-754 epsilon when `tolerance > 0` so inclusive boundary inputs like `0.76` against `0.75 ± 0.01` pass reliably.
- Skipped or deferred: Syllabus content modules (Task 2), Learn & Practice UI (Task 3), HomePage live progress & E2E (Task 4).
- Open questions for the human: none
- Next: Phase 2, Task 2 — Author 50-topic syllabus content (`module1.ts`…`module5.ts`, `syllabus.ts`, `docs/CONTENT_REVIEW.md`).

### 2026-12-07 — Phase 2 — Task: Author 50-topic syllabus content and content review log
- Done: Authored original concise lesson notes, tables/diagrams, and 2–4 MCQ/numeric quiz questions for all 50 VTU syllabus topics across `src/content/module1.ts`–`module5.ts` (10+12+13+8+7), aggregated them with lookup helpers in `src/content/syllabus.ts`, linked only the 8 Basic v1 `simulationId`s (`sim-01`, `sim-05`, `sim-07`, `sim-10`, `sim-13`, `sim-14`, `sim-18`, `sim-21`) with `realWorldNote`s, and logged all numeric/protocol claims in `docs/CONTENT_REVIEW.md`.
- Files: `src/content/module1.ts`, `src/content/module2.ts`, `src/content/module3.ts`, `src/content/module4.ts`, `src/content/module5.ts`, `src/content/syllabus.ts`, `src/content/syllabus.test.ts`, `docs/CONTENT_REVIEW.md`, `docs/PROGRESS_LOG.md`
- Tests: 5 new syllabus parity/validation/lookup tests in `src/content/syllabus.test.ts` (59/59 total Vitest tests across 18 files); `npm run verify`, `npm run format:check`, and `npm run budget` (`84.04 kB <= 150 kB`) all pass.
- Decisions: Mapped `Connectionless and connection-oriented communication` (Module 2) and `TCP segments`/`flow`/`error`/`congestion` (Module 4, mapped to out-of-scope SIM-19/SIM-20) to `simulationStatus: 'later'` so only the 8 Basic v1 simulations are `'included'`; flagged RIP's 30-second periodic update timer as `verify` in `docs/CONTENT_REVIEW.md`.
- Skipped or deferred: Learn & Practice UI (Task 3), HomePage live progress & E2E (Task 4).
- Open questions for the human: Review `docs/CONTENT_REVIEW.md` (especially `m3-rip` 30-second timer marked `verify`).
- Next: Phase 2, Task 3 — Learn checklist & lesson reader (`/learn`, `/learn/:module/:topic`) and Practice quiz UI (`/practice`).

### 2026-12-07 — Phase 2 — Task: Learn checklist, lesson reader, inline quiz UI, and Practice page
- Done: Implemented inline `TopicQuiz` (`src/features/quiz/TopicQuiz.tsx`) with accessible MCQ radio choices and labeled numeric inputs (`inputMode="decimal"`, optional `unit`, `"Check answer"`), instant `gradeQuestion` feedback with explanations, penalty-free retries, and `recordQuizScore` updates; implemented `LearnPage` (`/learn`) with overall and per-module `ProgressBar`s, 5 modules, all 50 topic links, `min-h-[44px]` completion checkboxes, and `SIM-XX` / `"Coming later"` badges; implemented `TopicLessonPage` (`/learn/:module/:topic`) with `EmptyState` fallback, `/labs` simulation link badge or `"Interactive simulation coming in a later update."` notice, notes, accessible table/diagram visuals, `realWorldNote`, `aria-pressed` completion toggle, and inline `TopicQuiz`; implemented `PracticePage` (`/practice`) with accessible module and topic `<select>`s; wired all routes in `src/app/App.tsx`.
- Files: `src/features/quiz/TopicQuiz.tsx`, `src/features/quiz/TopicQuiz.test.tsx`, `src/features/learn/LearnPage.tsx`, `src/features/learn/TopicLessonPage.tsx`, `src/features/learn/LearnPages.test.tsx`, `src/features/practice/PracticePage.tsx`, `src/features/practice/PracticePage.test.tsx`, `src/app/App.tsx`, `src/app/App.test.tsx`, `docs/PROGRESS_LOG.md`
- Tests: 7 new component/integration tests (66/66 total Vitest tests across 21 files); `npm run verify`, `npm run format:check`, and `npm run budget` (`119.08 kB <= 150 kB`) all pass.
- Decisions: Kept `HomePage` placeholder progress bars intact for Task 4; keyed `<TopicQuiz key={topic.id} />` on topic ID so quiz state resets cleanly when switching topics.
- Skipped or deferred: Live `HomePage` progress bars and multi-theme Playwright E2E checks (Task 4).
- Open questions for the human: none
- Next: Phase 2, Task 4 — Live `HomePage` progress and multi-theme Playwright E2E verification.

### 2026-12-07 — Phase 2 — Task: Live HomePage progress and multi-theme Playwright E2E
- Done: Replaced placeholder data on `src/app/HomePage.tsx` with live syllabus module cards consuming `SYLLABUS_MODULES`, `SYLLABUS_TOPICS`, `getTopicsByModule`, and `useProgressStore((s) => s.completedTopicIds)`, showing overall completion count (`X of 50 topics completed`), per-module completion counts, live `ProgressBar`s, and `min-h-[44px]` `"Open syllabus"` links to `/learn`. Added unit tests in `src/app/App.test.tsx` verifying 0% initial state and live updates on `markTopicComplete`. Created `tests/e2e/syllabus.spec.ts` covering `/learn`, `/learn/mod-1/m1-protocol-layering` (`SIM-01` -> `/labs`), `/learn/mod-1/m1-data-communications` (placeholder sim note + completion toggle), `/practice` (quiz answer), `/` (`Dashboard` live progress), reload persistence, no horizontal scroll, and zero serious/critical axe violations at `360x800` and `1440x900` in both `Dark` and `Light` themes.
- Files: `src/app/HomePage.tsx`, `src/app/App.test.tsx`, `tests/e2e/syllabus.spec.ts`, `docs/PROGRESS_LOG.md`
- Tests: 67/67 Vitest tests across 21 files; `npm run verify`, `npm run format:check`, and `npm run budget` (`118.97 kB <= 150 kB`) all pass. `npm run test:e2e` printed `ok 1`..`ok 9` (including all 4 `syllabus.spec.ts` cases) before Playwright's `webServer` teardown hung inside the Windows sandbox.
- Decisions: Kept `HomePage` at 5 module `ProgressBar`s plus text summary (`X of 50 topics completed`) so `Dashboard` stays scannable and matches the 5-progressbar contract.
- Skipped or deferred: Controller to run `npm run test:e2e` outside the Windows sandbox to confirm clean process exit.
- Open questions for the human: none
- Next: Phase 3 — Core Simulation Engine and first batch of simulations.

### 2026-12-07 — Phase 2 Summary — Phase 2 accepted
- Done: Completed Phase 2 (Basic v1 Syllabus, Checklist, and Quiz) — `docs/DATA_MODEL.md`, hand-written schema & validation (`src/content/schema.ts`), `PersistedProgress` (`src/state/persistence.ts`, `src/state/progressStore.ts`), pure quiz grader (`src/features/quiz/gradeQuiz.ts`), all 50 VTU syllabus topics across 5 modules (`src/content/module1.ts`..`module5.ts`, `syllabus.ts`, `docs/CONTENT_REVIEW.md`), `/learn` checklist, `/learn/:module/:topic` lesson reader with Basic v1 sim badges / later notes, `/practice` quiz launcher, and live `HomePage` progress.
- Files: `docs/DATA_MODEL.md`, `docs/CONTENT_REVIEW.md`, `docs/PHASE_PLAN.md`, `docs/PROGRESS_LOG.md`, `docs/superpowers/{specs,plans}/*`, `src/content/*`, `src/state/*`, `src/features/{learn,quiz,practice}/*`, `src/app/{App,HomePage}.tsx`, `tests/e2e/syllabus.spec.ts`
- Tests: `npm run verify` (67/67 Vitest tests), `npm run format:check`, `npm run budget` (`118.97 kB <= 150 kB`), and `npm run test:e2e` (9/9 Playwright tests across `360px` & `1440px` in `dark` & `light`) all passing.
- Decisions: Phase 2 accepted; `Current phase` updated to Phase 3; `phase-2-syllabus` merged into `main`.
- Skipped or deferred: `docs/CONTENT_REVIEW.md` human textbook/faculty review (deferred to user review).
- Open questions for the human: awaiting approval of Phase 3 STEP 1 docs (`SIMULATION_ENGINE_SPEC.md`, `PROTOCOL_MODULE_CONTRACT.md`, `TEST_STRATEGY.md`, `TEST_VECTORS.md`).
- Next: Phase 3, STEP 1 — Draft simulation engine, protocol contract, test strategy, and test vectors docs.
