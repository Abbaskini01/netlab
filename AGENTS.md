# AGENTS.md — NetLab

This file is the entry point for any coding agent working in this repository. Read it fully before doing anything else.

## What this project is

NetLab is a free, frontend-only, offline-capable web app (React + TypeScript + Vite, static PWA) that teaches the VTU Computer Networks syllabus (5 modules) through deterministic, interactive protocol simulations, and connects each concept to real-world engineering. It must work equally well on phones and desktops.

Core idea: ONE reusable, deterministic, event-sourced simulation engine; every simulation is a small protocol module on top of it. Lessons are data, not bespoke code.

## Read order (always, at the start of a session)

1. `docs/BASIC_V1_SCOPE.md` — active scope for Basic v1 (**overrides other docs where they conflict**)
2. `docs/PRD.md` — what we are building and what is out of scope
3. `docs/ARCHITECTURE.md` — structure, boundaries, decisions
4. `docs/AGENT_RULES_AND_GUARDRAILS.md` — hard rules (read twice)
5. `docs/CODING_STANDARDS.md` — how code is written
6. `docs/PHASE_PLAN.md` — current phase and what is next
7. `docs/DEFINITION_OF_DONE.md` — when a task counts as finished
8. `docs/PROGRESS_LOG.md` — what has been done; read the last 5 entries
9. Task-specific docs, when they exist: `docs/SIMULATION_ENGINE_SPEC.md`, `docs/PROTOCOL_MODULE_CONTRACT.md`, `docs/DATA_MODEL.md`, `docs/DESIGN_SYSTEM.md`, `docs/TEST_STRATEGY.md`, `docs/TEST_VECTORS.md`, `docs/sims/SIM-XX_*.md`, `docs/VTU_SYLLABUS_MAPPING.md`

If a document listed here does not exist yet, say so and continue with the others. Never invent its contents.

## Commands (fill in at the end of Phase 0 and keep current)

| Purpose | Command |
| --- | --- |
| Install | `npm install` |
| Dev server | `npm run dev` |
| Unit tests | `npm run test` |
| Type check | `npm run typecheck` |
| Lint | `npm run lint` |
| Build | `npm run build` |
| E2E tests | `npm run test:e2e` |
| Bundle size budget check | `npm run budget` |
| Full verification (must pass before any commit) | `npm run verify` |

`npm run verify` runs lint, type-check, unit tests and build. If it does not exist yet, creating it is part of Phase 0.

## Non-negotiable rules (summary; full list in AGENT_RULES_AND_GUARDRAILS.md)

1. `src/engine` and `src/protocols` must never import React, the DOM, or anything from `src/renderer`, `src/features`, `src/ui`.
2. All protocol and numerical results come from deterministic code with tests. No LLM, no network calls at runtime, no paid APIs.
3. Work in small tasks (one deliverable each). Tests first. Never leave the repo with failing tests or a broken build.
4. Do not add a dependency without asking. Do not expand scope beyond the current phase.
5. Every simulation declares its fidelity (Faithful / Simplified model / Conceptual) and its assumptions.
6. Mobile and desktop are designed together. Nothing may rely on hover. Touch targets are at least 44 px.
7. Write original content. Do not copy text, figures or code from textbooks, other sites or other repositories.

## Working method

Use the Superpowers workflow when available: brainstorm and confirm the design with the human, write a plan of small tasks, implement test-first (red, green, refactor), then review for spec compliance and code quality before finishing. Use a separate git branch or worktree per phase.

At the end of every task:
1. Run `npm run verify`.
2. Append an entry to `docs/PROGRESS_LOG.md` using the template there.
3. Commit with a clear message (see CODING_STANDARDS.md).

## When to stop and ask the human

- A requirement is ambiguous, conflicting, or missing from the docs.
- The task needs a new dependency, a change to the architecture, or a change to a document in `docs/`.
- A test cannot be made to pass without changing expected protocol behaviour.
- You are about to delete or rewrite large amounts of existing work.

## Where decisions live

Architecture decisions are recorded in `docs/ARCHITECTURE.md` under "Decision log". Add a new entry when a decision changes; never silently contradict a recorded one.
