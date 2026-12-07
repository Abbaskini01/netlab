# Phase 2 Implementation Plan — Syllabus Lessons, Checklist, and Quiz

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver the 5-module, 50-topic VTU syllabus as typed lesson pages, an interactive syllabus checklist with local persistence, an MCQ + numeric-with-tolerance quiz UI, and live progress on the Home dashboard.

**Architecture:** Plain typed TypeScript content in `src/content/` validated by hand-written type guards; versioned `localStorage` progress persistence in `src/state/`; pure quiz grading + feature components in `src/features/`; wired into `src/app/App.tsx` and `HomePage.tsx`.

**Tech Stack:** React 19, TypeScript (strict), React Router, Zustand, Tailwind CSS v4, Vitest + Testing Library, Playwright + axe. Zero new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-07-phase-2-syllabus-design.md`

## Global Constraints
- Zero new dependencies (no `zod`, no Markdown/MDX).
- Architecture boundaries in `eslint.config.js` must stay green (`src/content/` imports nothing from `engine`, `protocols`, `renderer`, `features`, `app`; `src/features/` never imported by anything except `src/app/`).
- No `any`, no `console.log`, no hard-coded hex colours in components, `>= 44 px` touch targets, `1 h1` per page, landmarks `header`/`nav`/`main`, `<= 150 kB` gzipped JS entry (`npm run budget`).
- Test first (red, green, refactor). After every task: `npm run verify`, `npm run format:check`, `npm run budget`, `docs/PROGRESS_LOG.md` entry, and commit.
- All lesson notes and quiz questions must be original wording; list every numeric/protocol claim in `docs/CONTENT_REVIEW.md`.

## Review Focus
- Corrupt or future-version `localStorage` `'netlab:progress'` JSON must never crash the app; must reset cleanly to `{ schemaVersion: 1, completedTopicIds: [], quizScores: {} }`.
- Auto-complete on passing a topic's quiz must NEVER auto-uncomplete a topic that was manually marked complete; manual toggle always wins.
- Numeric quiz input edge cases: whitespace, empty string, `NaN`/`Infinity`, negative numbers, and boundary tolerance (`|actual - expected| <= tolerance`).
- Missing or invalid `:module` / `:topic` URL params on `/learn/:module/:topic` must render a friendly fallback (`EmptyState` + link back to `/learn`), never crash.
- 50-topic parity with `docs/VTU_SYLLABUS_MAPPING.md`: exact module counts (`10 + 12 + 13 + 8 + 7 = 50`), unique `id`s, exact 8 Basic v1 `simulationId`s (`sim-01`, `sim-05`, `sim-07`, `sim-10`, `sim-13`, `sim-14`, `sim-18`, `sim-21`), and `simulationStatus === 'later'` on all other topics.

---

### Task 1: Schema, Progress Persistence & Store, and Quiz Grader

**Files:**
- Create: `src/content/schema.ts`, `src/content/schema.test.ts`
- Modify: `src/state/persistence.ts`, `src/state/persistence.test.ts`
- Create: `src/state/progressStore.ts`, `src/state/progressStore.test.ts`
- Create: `src/features/quiz/gradeQuiz.ts`, `src/features/quiz/gradeQuiz.test.ts`

**Interfaces:**
- Produces:
  - `src/content/schema.ts`: `ModuleId`, `SimulationStatus`, `TopicVisual`, `McqQuestion`, `NumericQuestion`, `QuizQuestion`, `TopicLesson`, `SyllabusModule`, `isTopicLesson(v: unknown): v is TopicLesson`, `isSyllabusModule(v: unknown): v is SyllabusModule`, `validateSyllabusData(modules: readonly SyllabusModule[], topics: readonly TopicLesson[]): string[]`
  - `src/state/persistence.ts`: `PersistedProgress` (`{ schemaVersion: 1; completedTopicIds: string[]; quizScores: Record<string, { correct: number; total: number }> }`), `PROGRESS_STORAGE_KEY = 'netlab:progress'`, `DEFAULT_PROGRESS`, `parsePersistedProgress`, `loadProgress()`, `saveProgress(progress)` on `PersistenceAdapter`
  - `src/state/progressStore.ts`: `createProgressStore(persistence?)`, `progressStore`, `useProgressStore(selector)` with `toggleTopicComplete(topicId)`, `markTopicComplete(topicId)`, `recordQuizScore(topicId, correct, total)`, `resetProgress()`
  - `src/features/quiz/gradeQuiz.ts`: `gradeQuestion(question: QuizQuestion, answer: number | string): { correct: boolean; explanation: string }`

- [ ] **Step 1: Write failing tests first**
  - `src/content/schema.test.ts`: validates valid `SyllabusModule`/`TopicLesson` and rejects missing fields, invalid `simulationStatus`, `< 2` questions, or out-of-range `correctIndex`.
  - `src/state/persistence.test.ts`: add tests for `loadProgress` / `saveProgress` / `parsePersistedProgress` (empty, valid, malformed JSON, unsupported `schemaVersion`, invalid `quizScores` entries).
  - `src/state/progressStore.test.ts`: tests `toggleTopicComplete`, `markTopicComplete` (idempotent), `recordQuizScore` (persists to storage, auto-completes when `correct === total` if called via helper or store, and never uncompletes an already-completed topic even if a retry scores `< total`).
  - `src/features/quiz/gradeQuiz.test.ts`: tests MCQ right/wrong, numeric exact, numeric within tolerance (`|actual - expected| <= tolerance`), numeric outside tolerance, whitespace/empty/`NaN`/`Infinity` returning `{ correct: false, explanation }`.
- [ ] **Step 2: Run `npm run test` to confirm red phase**
- [ ] **Step 3: Implement `src/content/schema.ts`, extend `src/state/persistence.ts`, implement `src/state/progressStore.ts` and `src/features/quiz/gradeQuiz.ts`**
- [ ] **Step 4: Run `npm run format`, `npm run verify`, `npm run format:check`, `npm run budget`**
- [ ] **Step 5: Append Task 1 entry to `docs/PROGRESS_LOG.md` and commit**

---

### Task 2: All 5 Modules & 50 Topics Content Data + `docs/CONTENT_REVIEW.md`

**Files:**
- Create: `src/content/module1.ts`, `src/content/module2.ts`, `src/content/module3.ts`, `src/content/module4.ts`, `src/content/module5.ts`, `src/content/syllabus.ts`
- Create: `src/content/syllabus.test.ts`
- Create: `docs/CONTENT_REVIEW.md`

**Interfaces:**
- Consumes: `SyllabusModule`, `TopicLesson`, `validateSyllabusData` from `src/content/schema.ts`
- Produces: `SYLLABUS_MODULES: readonly SyllabusModule[]`, `SYLLABUS_TOPICS: readonly TopicLesson[]`, `getModuleById(id: string)`, `getTopicsByModule(moduleId: ModuleId)`, `getTopicById(topicId: string)`

- [ ] **Step 1: Write failing `src/content/syllabus.test.ts`**
  - Asserts `SYLLABUS_MODULES` has 5 modules (`mod-1`..`mod-5`).
  - Asserts `SYLLABUS_TOPICS` has 50 topics (`10 + 12 + 13 + 8 + 7`), all unique `id`s, `validateSyllabusData` returns `[]`.
  - Asserts every Basic v1 simulation (`sim-01`, `sim-05`, `sim-07`, `sim-10`, `sim-13`, `sim-14`, `sim-18`, `sim-21`) is referenced with `simulationStatus: 'included'`, and no other simulation IDs have `simulationStatus: 'included'`.
  - Asserts every topic has 2–4 valid questions and `notes` between ~80–250 words.
- [ ] **Step 2: Run `npm run test` to confirm red phase**
- [ ] **Step 3: Author `module1.ts`..`module5.ts`, `syllabus.ts`, and `docs/CONTENT_REVIEW.md`**
  - Match all 50 topic titles and module assignments in `docs/VTU_SYLLABUS_MAPPING.md` 1:1.
  - Original conservative wording; record every topic with specific numeric/protocol claims in `docs/CONTENT_REVIEW.md` (marking any uncertain claims as `verify`).
- [ ] **Step 4: Run `npm run format`, `npm run verify`, `npm run format:check`, `npm run budget`**
- [ ] **Step 5: Append Task 2 entry to `docs/PROGRESS_LOG.md` and commit**

---

### Task 3: Lesson Reader, `/learn` Checklist, Inline Quiz UI, and `/practice`

**Files:**
- Create: `src/features/quiz/TopicQuiz.tsx`, `src/features/quiz/TopicQuiz.test.tsx`
- Create: `src/features/learn/LearnPage.tsx`, `src/features/learn/TopicLessonPage.tsx`, `src/features/learn/LearnPages.test.tsx`
- Create: `src/features/practice/PracticePage.tsx`, `src/features/practice/PracticePage.test.tsx`
- Modify: `src/app/App.tsx`, `src/app/App.test.tsx`

**Interfaces:**
- Consumes: `SYLLABUS_MODULES`, `SYLLABUS_TOPICS`, `getModuleById`, `getTopicsByModule`, `getTopicById`, `gradeQuestion`, `useProgressStore`, and `src/ui/*` primitives.
- Produces:
  - `/learn` (`LearnPage`): 5 modules with live `ProgressBar`s, topic checklist rows with `>= 44 px` completion toggle button/checkbox and links to `/learn/:module/:topic`.
  - `/learn/:module/:topic` (`TopicLessonPage`): single `<h1>`, `Badge` for Basic v1 simulation linking to `/labs` or `"Interactive simulation coming in a later update."` for `simulationStatus === 'later'`, notes, optional table/diagram visual, `TopicQuiz`, manual complete toggle, and friendly fallback for unknown `:module`/`:topic`.
  - `/practice` (`PracticePage`): module/topic selector launching `TopicQuiz` inline.

- [ ] **Step 1: Write failing component tests** (`TopicQuiz.test.tsx`, `LearnPages.test.tsx`, `PracticePage.test.tsx`, update `App.test.tsx`)
  - Query by role/label; test MCQ & numeric tolerance feedback, retry without penalty, auto-complete never auto-uncompleting a manually completed topic, out-of-scope simulation note vs Basic v1 `/labs` badge, and unknown topic fallback.
- [ ] **Step 2: Run `npm run test` to confirm red phase**
- [ ] **Step 3: Implement `TopicQuiz.tsx`, `LearnPage.tsx`, `TopicLessonPage.tsx`, `PracticePage.tsx`, and wire routes in `src/app/App.tsx`**
- [ ] **Step 4: Run `npm run format`, `npm run verify`, `npm run format:check`, `npm run budget`**
- [ ] **Step 5: Append Task 3 entry to `docs/PROGRESS_LOG.md` and commit**

---

### Task 4: Live `HomePage` Progress + Multi-Theme Playwright E2E

**Files:**
- Modify: `src/app/HomePage.tsx`, `src/app/App.test.tsx`
- Modify: `tests/e2e/smoke.spec.ts`
- Create: `tests/e2e/syllabus.spec.ts`

**Interfaces:**
- Consumes: `SYLLABUS_MODULES`, `getTopicsByModule`, `useProgressStore`

- [ ] **Step 1: Write failing tests**
  - Update `src/app/App.test.tsx`: `HomePage` renders live `0%` progress initially, updates when topics are completed in `progressStore`, no `"Placeholder data"` badges remain.
  - Create `tests/e2e/syllabus.spec.ts`: opens `/learn`, opens a topic, answers a quiz question, marks topic complete, reloads page, verifies completion and `HomePage` progress persist across reload.
- [ ] **Step 2: Run `npm run test` to confirm red phase**
- [ ] **Step 3: Update `src/app/HomePage.tsx` to read live module/topic counts and completion progress from `progressStore`**
- [ ] **Step 4: Run `npm run format`, `npm run verify`, `npm run format:check`, `npm run budget`, and `npm run test:e2e`** (at `360px` & `1440px` in `dark` & `light`, zero horizontal scroll, zero serious/critical axe violations)
- [ ] **Step 5: Append Task 4 entry to `docs/PROGRESS_LOG.md`, commit, and push `phase-2-syllabus`**
