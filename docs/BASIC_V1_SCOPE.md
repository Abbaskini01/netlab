# BASIC V1 SCOPE — NetLab

Status: active from 2026-12-07. **This document overrides `PRD.md`, `VTU_SYLLABUS_MAPPING.md` (release column), `DESIGN_SYSTEM.md` and the old phase list wherever they disagree.** Everything else in those documents still applies (architecture, guardrails, coding standards, definition of done).

## Why

Goal: a basic, correct, working version for students, to be reviewed and accepted by the faculty. Everything beyond it waits for later updates ("v2"), after approval. Speed comes from cutting scope, not from lowering quality: correctness tests stay.

## In scope (Basic v1)

1. **Syllabus:** all 5 modules and all 50 topics in `VTU_SYLLABUS_MAPPING.md` appear as simple lesson pages: short original notes (about 100–200 words), one simple diagram or table where useful, 2–4 quiz questions. The syllabus checklist shows which topics are completed.
2. **Eight simulations** (the only interactive simulations in v1):

| ID | Simulation | Module | Fidelity | Notes |
| --- | --- | --- | --- | --- |
| SIM-18 | TCP connection (three-way handshake, data, close) | 4 | Faithful (state machine) | include "drop this packet" toggle |
| SIM-21 | DNS resolution | 5 | Simplified model | cache hit and full recursive path |
| SIM-05 | Error detection: parity, checksum, CRC (Hamming optional if time allows) | 2 | Faithful | CRC steps shown as in VTU answers; numeric answers checked |
| SIM-07 | Sliding window and ARQ (Stop-and-Wait, Go-Back-N, Selective Repeat) | 2 | Simplified model | loss toggle, window size |
| SIM-10 | Subnetting calculator and visualizer | 3 | Faithful | calculator style, step-by-step |
| SIM-13 | Distance vector routing | 3 | Faithful (rounds) | editable small graph (form-based editing, no drag canvas), link cost change, link down |
| SIM-14 | Link state routing (Dijkstra per router) | 3 | Faithful (rounds) | same small graph |
| SIM-01 | Encapsulation (OSI and TCP/IP views) | 1 | Simplified model | message down the layers and back up |

3. **Simulation controls:** play, pause, step forward, step back, restart, speed, a timeline list of events, and a packet inspector showing real computed fields. Failure injection is limited to a simple "drop" toggle (packet or link) in v1.
4. **Devices:** works on phone and desktop. One vertical layout (phone) and one horizontal layout (desktop) for message-sequence scenes; routing graphs are shown at a fixed readable size with scroll if needed.
5. **Practice:** multiple-choice and numeric questions with instant explanation; per-topic and per-module progress stored on the device.
6. **App:** dark and light themes (the high-contrast theme already built stays, no further work on it), shell with 5 destinations (Home, Learn, Labs, Real World, Practice), deployed on Vercel.
7. **Real-world note:** one short note (2–3 sentences) per simulation, not a full panel.
8. **Quality:** known-answer tests for every protocol and numeric result, determinism test for the engine, keyboard operation, labels and contrast, checked at 360 px and 1440 px. Faculty accuracy review before release.

## Out of scope for Basic v1 (moves to later updates)

SIM-02, 03, 04, 06, 08, 09, 11, 12, 15, 16, 17, 19, 20, 22, 23, 24, 25, 26, 27 (the topics they cover remain as lesson text only); three learning depths; industry and system design panels, interview bank, troubleshooting playbook; offline install (PWA); compare mode; shareable URL state; practical challenges; spaced review; bookmarks and notes; global search and glossary page (a simple glossary list may be added only if time remains); topology drag editor with pan and zoom; protocol playground; export; classroom mode; localization; styleguide page; Playwright testing beyond Chromium; fork-on-intervention in the engine; engine snapshots.

For topics whose simulation is out of scope, the lesson page carries a small note "Interactive simulation coming in a later update."

## Engine simplification for v1

Keep the architecture rules (engine and protocols isolated from React, deterministic, seeded randomness, event log as the source of truth, scene separate from layout). Simplify the implementation:

- Re-run the scenario from the start when a parameter or toggle changes; no forking, no snapshots.
- Two layout adapters only (vertical, horizontal) plus a fixed graph view for routing.
- Build the engine from its first two clients (SIM-18 and SIM-05), extract shared code afterwards.

## Release definition

Basic v1 is done when: all 50 topics have lesson pages and a working checklist; the 8 simulations run with known-answer tests passing; the app works on a phone and a laptop; the deployed site is live; CI is green; and the faculty accuracy review notes are addressed.