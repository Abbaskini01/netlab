# DATA MODEL — NetLab (Basic v1)

Status: draft for Phase 2 human approval. Follows `docs/BASIC_V1_SCOPE.md` and `docs/VTU_SYLLABUS_MAPPING.md`.

## 1. Content format

Lesson, topic, and quiz data live as typed TypeScript modules under `src/content/` (plain TS objects, no MDX or Markdown pipeline). All content is validated at test/build time against a schema (`zod` or typed validator, as approved).

## 2. Core entities

### Module (`SyllabusModule`)
- `id`: `'mod-1' | 'mod-2' | 'mod-3' | 'mod-4' | 'mod-5'`
- `number`: `1 | 2 | 3 | 4 | 5`
- `title`: string (matches `VTU_SYLLABUS_MAPPING.md`)
- `description`: string (1–2 sentences)

### Topic & Lesson (`TopicLesson`)
Each row of `VTU_SYLLABUS_MAPPING.md` maps 1:1 to one `TopicLesson` (50 topics total: 10 + 12 + 13 + 8 + 7).

- `id`: string (unique slug, e.g. `'m1-protocol-layering'`)
- `moduleId`: `SyllabusModule['id']`
- `order`: number (1-based within module)
- `title`: string (exact topic name from `VTU_SYLLABUS_MAPPING.md`)
- `simulationId`: string | null (only the 8 Basic v1 simulations: `'sim-01'`, `'sim-05'`, `'sim-07'`, `'sim-10'`, `'sim-13'`, `'sim-14'`, `'sim-18'`, `'sim-21'`; `null` for text-only topics)
- `simulationStatus`: `'included' | 'later'` (`'later'` shows `"Interactive simulation coming in a later update."`)
- `summary`: string (1-line hook)
- `notes`: string[] (short original paragraphs, ~100–200 words total)
- `visual`: `{ kind: 'table'; caption: string; headers: string[]; rows: string[][] } | { kind: 'diagram'; caption: string; steps: string[] } | null`
- `realWorldNote`: string | null (2–3 sentences when `simulationId` is set)
- `questions`: `QuizQuestion[]` (2–4 questions per topic)

### Quiz Question (`QuizQuestion`)
Discriminated union on `type`:
- **MCQ (`type: 'mcq'`)**:
  - `id`: string
  - `prompt`: string
  - `options`: string[] (2–4 choices)
  - `correctIndex`: number
  - `explanation`: string
- **Numeric (`type: 'numeric'`)**:
  - `id`: string
  - `prompt`: string
  - `expected`: number
  - `tolerance`: number (default `0` for exact integers/bits, e.g. `0.01` for floats)
  - `unit`?: string
  - `explanation`: string

## 3. Progress persistence (`PersistedProgress`, `src/state/`)

Stored in `localStorage` under `'netlab:progress'` through `PersistenceAdapter`:
- `schemaVersion`: `1`
- `completedTopicIds`: `string[]` (manual checklist toggle or completed quiz)
- `quizScores`: `Record<string, { correct: number; total: number }>` (keyed by `topicId`, best or latest attempt)

All persisted JSON is validated before use; malformed or unknown-version data resets safely to empty defaults.

## 4. Boundary rules

- `src/content/` never imports from `src/protocols/`, `src/engine/`, `src/renderer/`, `src/features/`, or `src/app/`.
- `TopicLesson.simulationId` is a plain string id only.
