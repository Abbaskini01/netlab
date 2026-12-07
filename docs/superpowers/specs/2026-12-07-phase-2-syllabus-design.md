# Phase 2 Design — Syllabus Lessons, Checklist, and Quiz (Basic v1)

**Date:** 2026-12-07  
**Branch:** `phase-2-syllabus`  
**Authorities:** `docs/BASIC_V1_SCOPE.md`, `docs/DATA_MODEL.md`, `docs/VTU_SYLLABUS_MAPPING.md`, `docs/AGENT_RULES_AND_GUARDRAILS.md`, `docs/CODING_STANDARDS.md`, `docs/DESIGN_SYSTEM.md`.

## 1. Decisions
- **Content format:** Plain typed TypeScript modules under `src/content/` (`module1.ts` … `module5.ts`, aggregated in `src/content/syllabus.ts`). No Markdown/MDX pipeline.
- **Zero new dependencies:** No `zod` or other packages. Use hand-written TypeScript type guards in `src/content/schema.ts` and `src/state/persistence.ts`.
- **Completion & quiz rules:**
  - Manual checklist toggle always wins: auto-complete may mark a topic complete when all its quiz questions are answered correctly, but it must never auto-uncomplete a topic.
  - Quiz answers can be retried without penalty; `quizScores` records `{ correct, total }` for the topic.
- **Simulation status notes:**
  - Topics linked to one of the 8 Basic v1 simulations (`SIM-01`, `SIM-05`, `SIM-07`, `SIM-10`, `SIM-13`, `SIM-14`, `SIM-18`, `SIM-21`) render a `Badge` naming the simulation and linking to `/labs`.
  - All other topics (`simulationStatus: 'later'`) display `"Interactive simulation coming in a later update."`.
- **Content accuracy & review:**
  - All lesson notes, diagrams/tables, and quiz questions are original wording (~100–200 words per topic, conservative, no textbook copying).
  - Never invent or guess numbers, header sizes, ports, or timers. Every topic containing a specific numeric or protocol claim is listed in `docs/CONTENT_REVIEW.md` (marked `verify` if uncertain) for textbook/faculty review.

## 2. Architecture Boundaries
- `src/content/` imports nothing from `src/protocols/`, `src/engine/`, `src/renderer/`, `src/features/`, or `src/app/`.
- `src/features/` imports only `ui`, `state`, `content`, `renderer`, `engine`.
- `src/state/persistence.ts` owns all `localStorage` access (`netlab:progress` with `schemaVersion: 1` and safe fallback on malformed/unknown data).

## 3. Deliverables
1. `src/content/schema.ts`, `src/state/persistence.ts` (extended for `PersistedProgress`), `src/state/progressStore.ts`, `src/features/quiz/gradeQuiz.ts` + unit tests.
2. `src/content/module1.ts` … `module5.ts`, `src/content/syllabus.ts`, `docs/CONTENT_REVIEW.md` + 50-topic parity & validation test (`src/content/syllabus.test.ts`).
3. `src/features/learn/` (checklist `/learn`, lesson reader `/learn/:module/:topic`), `src/features/quiz/` (inline quiz UI + `/practice` page), routes in `src/app/App.tsx` + component tests.
4. Live progress on `src/app/HomePage.tsx` + multi-theme Playwright E2E (`360px` & `1440px` in `dark` & `light`, reload persistence, zero horizontal scroll, zero serious/critical axe violations).
