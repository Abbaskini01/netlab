# DEFINITION OF DONE — NetLab

A task is done only when every applicable item below is true. If you cannot tick an item, the task is not done; say which item and why.

## 1. Every task

- [ ] The deliverable matches the task description and the relevant docs; nothing outside the task was changed.
- [ ] Tests were written first and cover the new behaviour, including at least one failure or edge case.
- [ ] `npm run verify` passes (lint, type-check, unit tests, build).
- [ ] No new dependency was added without human approval.
- [ ] No `any`, no skipped or weakened tests, no leftover `console.log`, no commented-out code.
- [ ] Architecture boundaries hold (engine and protocols import no UI code).
- [ ] A `docs/PROGRESS_LOG.md` entry was added.
- [ ] The change is committed with a clear message.

## 2. Extra checks for engine and protocol code

- [ ] Known-answer vectors from `docs/TEST_VECTORS.md` are tested; new vectors were added before the code.
- [ ] Same seed and parameters give an identical event log (determinism test).
- [ ] No `Date.now()` or `Math.random()`.
- [ ] Fidelity class and assumptions are declared; "Faithful" is claimed only with a reference cross-check test.

## 3. Extra checks for a simulation (the six-step contract)

- [ ] Protocol module with typed states, events and packet schema.
- [ ] Known-answer tests pass.
- [ ] Scenario file with a normal case and at least two failure cases.
- [ ] Scene mapping works in horizontal, vertical (phone) and, if a topology, pan-zoom layouts.
- [ ] Explanation text exists for every event type at Beginner, Intermediate and Advanced.
- [ ] Lesson entry references the simulation id, fidelity badge, assumptions and "what this leaves out".
- [ ] Player works: play, pause, step, step back, restart, speed.
- [ ] Timeline and packet inspector show real computed values.
- [ ] Text transcript exists.

## 4. Extra checks for UI work

- [ ] Checked at 360 px and 1440 px; no horizontal page scroll at 360 px.
- [ ] Touch targets at least 44 px; nothing depends on hover.
- [ ] Operable by keyboard only; focus visible; accessible names present.
- [ ] Works in dark and light themes; contrast passes.
- [ ] Respects reduced motion.
- [ ] Uses design tokens, no hard-coded colours.

## 5. Extra checks for content

- [ ] Content validates against its schema (build passes).
- [ ] Text is original; no copied passages, figures or code.
- [ ] Facts are consistent with the syllabus mapping and the test vectors.
- [ ] Real-World panel: symptom named for each common problem; within 150 words per section; no marketing language.

## 6. Phase completion (human decides)

- [ ] All tasks in the phase are done under sections 1–5.
- [ ] The phase acceptance criteria in `docs/PHASE_PLAN.md` are met.
- [ ] The app is deployed to the preview URL and tried on a real phone and a laptop.
- [ ] `docs/PHASE_PLAN.md` "Current phase" line is updated.
- [ ] A phase summary was added to `docs/PROGRESS_LOG.md`.
- [ ] The human has reviewed and accepted the phase.

## 7. Bug severity

- Severity 1: wrong protocol behaviour or wrong numeric result. Blocks release.
- Severity 2: broken layout or interaction on a supported viewport.
- Severity 3: cosmetic.
