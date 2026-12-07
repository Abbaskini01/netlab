# PHASE PLAN — NetLab (Basic v1)

Current phase: **Phase 2** (update this line when a phase is accepted by the human).

Scope is defined in `docs/BASIC_V1_SCOPE.md`; it overrides anything here that conflicts. Each phase ends with a working, deployable app. The agent splits each phase into small tasks using the Superpowers workflow (brainstorm, plan, test-first build, review); the human approves the task plan first and accepts each task and phase. Estimates are rough (part-time, AI-assisted). `docs/DEFINITION_OF_DONE.md` applies to every task.

The old 10-phase plan is retired; its later work is the "later updates" list in `BASIC_V1_SCOPE.md`.

---

## Phase 0 — Foundation — DONE

Repo, strict TypeScript, boundary lint rules, Vitest, Playwright, bundle budget, CI, Vercel config.

## Phase 1 — Theme, shell and basic UI (about 1.5 days)

- **Objective:** the look and navigation, phone and desktop together.
- **Already done (Task 1):** tokens, dark/light/contrast themes, persistence, settings store, contrast test.
- **Remaining, as 2 tasks:**
  - **Task 2 — Primitives:** Button, Card, Badge (also used as fidelity badge), SegmentedControl (theme switch), ProgressBar, Tabs, a simple bottom/side Sheet (used later for the packet inspector), EmptyState, ErrorBoundaryFallback. Hand-written, no new dependencies. Component tests; Sheet focus and Escape tested in Playwright.
  - **Task 3 — Shell and pages:** responsive shell (bottom tab bar on phone, sidebar on desktop), five titled routes (Home, Learn, Labs, Real World, Practice), Home with placeholder module cards and progress bars marked as placeholder, theme switch. Playwright at 360 and 1440 px in dark and light: navigation works, no horizontal scroll, no serious or critical axe violations.
- **Accept when:** both tasks pass `npm run verify`, the e2e run and the budget check; deployed preview works on a real phone.
- **Dropped:** `/styleguide`, ProgressRing, Tooltip, Skeleton, search sheet, tablet rail (tablet uses the desktop or phone layout by width).

## Phase 2 — Syllabus lessons, checklist and quiz (about 2 days)

- **Write first (agent drafts, human approves):** `docs/DATA_MODEL.md` (short).
- **Build:** typed content data for the 5 modules and 50 topics (plain TypeScript data or Markdown; no MDX pipeline unless the agent justifies it and I approve); lesson page template; syllabus checklist with per-topic and per-module progress saved locally; quiz component (multiple choice and numeric with tolerance, instant explanation); a seed of 2–4 questions per topic; the "simulation coming later" note for out-of-scope topics.
- **Accept when:** every topic appears exactly once in the checklist; any topic can be opened, read, quizzed and marked complete; progress survives reload.
- **Risk:** content volume. Keep notes short; the human spot-checks facts.

## Phase 3 — Simulation engine with two simulations (about 4 days)

- **Write first:** `docs/SIMULATION_ENGINE_SPEC.md` and `docs/PROTOCOL_MODULE_CONTRACT.md` (both short, simplified per `BASIC_V1_SCOPE.md`), `docs/TEST_STRATEGY.md` (one page), initial entries in `docs/TEST_VECTORS.md`.
- **Build:** event log, scheduler, seeded random, network model with drop toggle, packet model with computed fields, scene builder, player (play, pause, step, step back, restart, speed), timeline, packet inspector (in the Sheet), vertical and horizontal layout; SIM-18 (TCP handshake with a drop case) and SIM-05 (parity, checksum, CRC).
- **Accept when:** same seed and parameters give the identical event log; step back and forward return identical states; known-answer tests pass; both simulations work on phone and desktop; a third simulation could be added by following the module contract.
- **Risk:** over-generalizing the engine. Build for two simulations only.

## Phase 4 — The other six simulations (about 6 days, one task each)

Each needs a short `docs/sims/SIM-XX_*.md` spec and test vectors first. Order:

1. SIM-21 DNS resolution
2. SIM-07 sliding window and ARQ
3. SIM-10 subnetting
4. SIM-13 distance vector routing
5. SIM-14 link state routing
6. SIM-01 encapsulation

- **Accept when:** each runs with its controls, a drop or failure case where it applies, a fidelity badge with assumptions and a one-line real-world note; DVR results equal Bellman-Ford and LSR results equal Dijkstra on test graphs; subnetting matches textbook examples.

## Phase 5 — Polish, accuracy review and release (about 2 days)

- **Build:** fix list, keyboard and label pass, check at 360 and 1440 px in both themes, README with a short user guide, production deploy, demo rehearsal.
- **Human:** a faculty member or strong classmate reviews the lessons and simulation answers; fixes follow.
- **Accept when:** CI green, review notes addressed, deployed site works on a phone and a laptop, release tag created.

### Demo sequence (about 6 minutes)

| Time | Screen | Action |
| --- | --- | --- |
| 0:00 | Home / Learn | Show the five modules and the completion checklist |
| 0:45 | SIM-01 | Type a message; step through the layers and back up |
| 1:45 | SIM-18 | Handshake, inspect a packet, drop the SYN-ACK |
| 3:00 | SIM-05 | Compute a CRC, flip a bit, show detection |
| 4:00 | SIM-13 | Break a link and watch the routing tables change |
| 5:00 | Phone | Open the same TCP scenario on a phone |
| 5:30 | Tests | Show a passing known-answer test |

---

## Milestones

| Phase | Estimate |
| --- | --- |
| 1 | 1.5 days |
| 2 | 2 days |
| 3 | 4 days |
| 4 | 6 days |
| 5 | 2 days |
| Total | about 15 days from now |

## When a phase slips

Cut features, never tests and never the syllabus checklist. If time runs short in Phase 4, drop the last simulations (SIM-01 first) and move them to the later updates list.