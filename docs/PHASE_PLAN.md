# PHASE PLAN — NetLab

Current phase: **Phase 1** (update this line when a phase is accepted by the human).

How to use: each phase ends with a working, deployable app. The agent breaks a phase into 3–6 small tasks using the Superpowers workflow (brainstorm → plan → test-first build → review). The human approves the plan before building starts and accepts the phase at the end. Time estimates are rough, for part-time AI-assisted work.

Every phase also follows `docs/DEFINITION_OF_DONE.md`.

---

## Phase 0 — Foundation (about 1 day)

- **Objective:** a deployed, empty but correct skeleton with the guardrails running.
- **Build:** Vite + React + TypeScript strict; Tailwind; React Router; Zustand; Vitest; Testing Library; Playwright with axe; ESLint + Prettier; boundary lint rules (engine/protocols isolation); folder structure from `ARCHITECTURE.md`; `npm run verify`; CI workflow; placeholder page; deploy.
- **Create:** `package.json`, configs, `src/` folders with `.gitkeep` or README stubs, CI file, `docs/` already present, `docs/ARCHITECTURE.md` decision log entries for chosen library versions and size budget.
- **Dependencies:** Node installed, Git host, free static-hosting account.
- **Tests:** one unit test, one component test, one Playwright smoke test (all in CI); one deliberate boundary violation proves the lint rule fails.
- **Acceptance:** fresh clone runs with `npm install` then `npm run dev`; `npm run verify` is green; the placeholder deploys from the main branch and loads on a phone and a laptop; AGENTS.md command table is accurate.
- **Risks:** over-configuring tooling (keep minimal); skipping the boundary lint rule.
- **Done when:** the deployed page loads on both devices and CI is green.

## Phase 1 — Design system and responsive shell (about 3 days)

- **Objective:** the look and navigation, mobile and desktop together.
- **Build:** design tokens (colour, type, spacing, radius, layer colours L1–L7), dark and light themes, UI primitives (Button, Card, Tabs, Sheet, Tooltip, Badge, Toggle), app shell (sidebar on desktop, bottom tab bar on phone), five top-level routes, dashboard with placeholder content, hidden `/styleguide` page. Write `docs/DESIGN_SYSTEM.md` first (agent drafts, human approves).
- **Tests:** component tests for primitives; Playwright navigation at 360 and 1440 px; axe on every stub page.
- **Acceptance:** no horizontal scroll at 360 px; targets at least 44 px; keyboard navigation works; both themes pass contrast checks.
- **Risks:** endless visual polish — timebox and lock tokens.
- **Done when:** the shell looks intentional on phone, tablet and desktop.

## Phase 2 — Content architecture and the syllabus (about 4 days)

- **Objective:** content pipeline and the whole syllabus as navigable lessons.
- **Build:** write `docs/DATA_MODEL.md`; Zod schemas; MDX loader; one stub lesson per row of `docs/VTU_SYLLABUS_MAPPING.md`; lesson reader with depth toggle; progress store with versioned persistence and export/import; glossary and search; quiz engine (MCQ, numeric with tolerance, ordering) with a small seed bank; Real-World panel shell; two fully written lessons (one conceptual, one numerical) to validate the format.
- **Tests:** build fails on an invalid content file; progress survives reload; quiz grading unit tests including numeric tolerance.
- **Acceptance:** every syllabus topic appears exactly once in the checklist; all five modules browsable.
- **Risks:** content volume — stubs plus real content only where simulations exist.
- **Done when:** a student can open any topic, read, answer a check and see progress update.

## Phase 3 — Simulation engine (about 6 days, the critical phase)

- **Objective:** the engine proven by two real simulations.
- **Build:** write `docs/SIMULATION_ENGINE_SPEC.md` and `docs/PROTOCOL_MODULE_CONTRACT.md` first; then event log and scheduler with tests; seeded random; network model; failure injector; scene graph types; minimal two-actor scene; player; inspector; timeline; vertical layout adapter; pan-zoom canvas; first modules SIM-18 (TCP handshake with lost SYN-ACK scenario) and SIM-05 (CRC).
- **Tests:** golden event logs; determinism with seeded loss; step back and forward land on identical states; Playwright same step count at five widths.
- **Acceptance:** the TCP lifecycle lesson runs with play, pause, step, back, speed, restart, inspector and timeline on phone and desktop; the same URL reproduces the same run.
- **Risks:** over-generalized engine (build only what two sims need); slow animation on low-end phones.
- **Done when:** a new simulation can be added by following the six-step contract without touching engine internals.

The six-step contract for adding a simulation: (1) protocol module with typed states, events, packet schema; (2) known-answer unit tests; (3) scenario file with a normal case and at least two failure cases; (4) scene mapping for the layout adapter families; (5) explanation templates for every event type at three depths; (6) lesson entry referencing the simulation id, fidelity and assumptions.

## Phase 4 — Core MVP simulations (about 10 days; four releasable sub-phases)

Each sub-phase needs its `docs/sims/SIM-XX_*.md` spec and test vectors first.

- **4a Transport and application:** finish SIM-18, SIM-19, SIM-20 (cwnd chart), SIM-21 (DNS). Accept when DNS shows both a cache hit and the full recursive path, and the cwnd values match the hand-computed slow start and AIMD vectors.
- **4b Data link:** SIM-05 with calculators F26; SIM-07 (Stop-and-Wait, Go-Back-N, Selective Repeat). Accept when CRC steps equal the worked vectors and ARQ behaves correctly under loss.
- **4c Network layer:** SIM-10 with F25; topology editor F13; SIM-02; SIM-13; SIM-14. Accept when DVR equals Bellman-Ford, LSR trees equal Dijkstra on random graphs, and count-to-infinity reproduces.
- **4d Models:** SIM-01 Encapsulation. Accept when layers, header names and order match the models and the receiver reverses the process.
- **Done when:** every MVP simulation runs with scenarios, three-depth explanations and passing known-answer tests.

## Phase 5 — Industry connection and capstone (about 4 days)

- **Build:** Real-World panel content for MVP topics (Strong and Moderate only); SIM-26 URL-to-Page composed from SIM-18 and SIM-21 plus ARP and HTTP steps (TLS shown as a labelled bridge topic); then P1 content (system design cards, interview bank, troubleshooting playbook) if time allows.
- **Tests:** content schema checks (word limits); capstone event-order test.
- **Acceptance:** every Strong topic has a panel; each "common problem" names a visible symptom; the capstone runs end to end.
- **Risks:** inaccurate industry claims — review each panel against a reputable reference.

## Phase 6 — Practice and progress (about 4 days) — MVP release gate

- **Build:** full question bank for MVP topics, exam mode, spaced review (resurface after 1, 3, 7 days, stored locally), challenges with simple predicates (start with five challenges and three predicates), progress dashboard, progress export/import.
- **Tests:** scheduler unit tests; grader tests with deliberate wrong and right runs.
- **Acceptance:** numeric questions are computed by engine functions; export then import restores progress exactly.
- **MVP is released after this phase.**

## Phase 7 — Complete the syllabus (about 8 days, in batches)

- **Order:** SIM-11, 12, 06, 08, 17, 22, 24, 25, 27, 03, 04, 15, 16, 09, 23; plus F17, F18, F27, F28. One simulation per task using the six-step contract. Write the "what this leaves out" note first for SIM-15 and SIM-25.
- **Acceptance:** every row in `VTU_SYLLABUS_MAPPING.md` has its interactive element; fidelity badges and limitation notes are present; no stub-only lessons remain.

## Phase 8 — Mobile polish, offline and accessibility (about 4 days)

- **Build:** PWA offline, transcripts, reduced-motion step mode, bottom-sheet refinement, performance budget checks.
- **Tests:** Playwright at 360, 390, 768, 1024, 1440; axe on every page; Lighthouse; manual run on one Android phone and one iPhone; screen-reader pass on three simulations.
- **Acceptance:** every simulation operable by touch only and keyboard only; no content loss at 360 px; works offline after first load.

## Phase 9 — Release (about 4 days)

- **Build:** full regression, human accuracy review of all content by a faculty member or strong peer (schedule Modules 3 and 4 earlier), fix list, README and user guide, production deploy, demo rehearsal.
- **Acceptance:** CI green; zero known inaccuracies in MVP content; release tag created; demo runs cleanly.

### Demo sequence (9 minutes)

| Time | Screen | Action |
| --- | --- | --- |
| 0:00 | Home | Show syllabus coverage per module |
| 0:30 | SIM-01 | Type a message; step through layers and the receiver |
| 2:00 | SIM-18 | Handshake, inspect a packet, drop the SYN-ACK |
| 4:00 | SIM-13 | Three routers, break a link, show count-to-infinity, enable split horizon |
| 6:00 | SIM-26 | Run the full URL sequence, open the stale-DNS panel |
| 7:30 | Phone | Open the same TCP scenario by link; vertical layout |
| 8:30 | Architecture slide + tests | Show engine diagram and a passing known-answer CRC test |

Backup: pre-installed offline PWA, saved scenario links, a short screen recording, a printed architecture diagram.

---

## Milestones

- MVP: after Phase 6 (about 5–6 weeks part-time).
- Full syllabus: after Phase 7 (about 8–9 weeks).
- Polished release: after Phase 9.

## What to do when a phase slips

Cut P1 and P2 items first, never the tests, never the syllabus checklist.
