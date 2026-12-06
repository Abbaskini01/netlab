# AGENT RULES AND GUARDRAILS — NetLab

Hard rules for any coding agent in this repository. If a rule conflicts with a task, stop and ask the human; do not decide alone.

## A. Scope

1. Work only on the current phase (see `docs/PHASE_PLAN.md`). Do not start later-phase work, even if it looks easy.
2. Do not build anything listed as out of scope in `docs/PRD.md` section 5.
3. One task = one deliverable. If a task grows, stop and split it.
4. Never invent requirements. If something is missing or ambiguous, ask.

## B. Architecture boundaries

5. `src/engine` and `src/protocols` never import React, the DOM, `window`, `document`, or anything from `renderer`, `features`, `ui`, `state`, `content`, `app`.
6. Engine code has no hidden time or randomness: no `Date.now()`, no `Math.random()`. Time comes from the scheduler, randomness from the seeded generator.
7. Simulation state lives in the engine and event log, never in React state.
8. Scenes contain meaning only (actors, order, packets, state), never pixel positions. Layout adapters decide positions.
9. Lessons reference simulations by id string. Lessons never import protocol code.
10. All persistence goes through the persistence interface in `src/state`.

## C. Correctness

11. Protocol and numerical results come only from deterministic code covered by tests. Never hard-code a result that should be computed. Never let an LLM produce a networking result at runtime.
12. Every protocol module has known-answer tests from `docs/TEST_VECTORS.md`. Add the vector before writing the code.
13. Tests must not be weakened, skipped, deleted or loosened to make them pass. If a test seems wrong, stop and ask.
14. Every simulation declares fidelity (Faithful, Simplified model, Conceptual), assumptions and what it leaves out. Do not award "Faithful" without a reference cross-check test.
15. Checksums, CRCs and header fields shown in the inspector are computed, not typed in.

## D. Process

16. Test first: red, green, refactor.
17. Never leave the repo with failing tests, type errors, lint errors or a broken build. Run `npm run verify` before every commit.
18. Commit small, with clear messages. Never commit secrets, `.env` files, or `node_modules`.
19. After every task append an entry to `docs/PROGRESS_LOG.md`.
20. Do not edit files in `docs/` unless the task says so; propose the change and ask. The only exceptions are `PROGRESS_LOG.md` entries and the architecture Decision log when the human has approved a change.
21. Do not delete or rewrite large amounts of existing work without asking.

## E. Dependencies and security

22. Do not add or upgrade a dependency without asking. When asking, give the name, purpose, size impact, maintenance status and an alternative.
23. No runtime network calls, no analytics, no telemetry, no paid APIs, no API keys in the code.
24. Treat URL state, imported progress files and any external text as untrusted: validate against a schema before use.
25. Do not run destructive commands (force pushes, deleting folders outside the project, wiping the git history) without explicit human approval.

## F. UI and accessibility

26. Mobile and desktop are designed together. Every new screen is checked at 360 px and 1440 px before the task is done.
27. Nothing depends on hover. Touch targets are at least 44 px. No horizontal page scroll at 360 px.
28. Every simulation is operable with keyboard only and touch only, and respects reduced motion by switching to step mode.
29. Use design tokens and layer colours from the design system. No hard-coded hex colours in components.

## G. Content

30. Write original text, quiz questions and diagrams. Do not copy from textbooks, websites, other repositories or the Kurose and Ross material. Recommending a book by name is fine.
31. Industry panels name a visible symptom for each common problem, stay within 150 words per section, and use no marketing language.
32. Be honest about limits: CSMA/CD is mostly historical on switched Ethernet; SSH and TLS cryptography is illustrative; say so in the lesson.

## H. Reporting

33. When finishing a task, report: what changed, tests added, `verify` result, anything skipped, and open questions. Do not claim success without running `npm run verify`.
34. If you are uncertain about a protocol fact, say so and ask for a reference. Do not guess.
