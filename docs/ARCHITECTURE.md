# ARCHITECTURE — NetLab

Status: v1.0 (planning baseline). Changes go through the Decision log at the bottom.

## 1. Decision summary

| Topic | Decision |
| --- | --- |
| Delivery | Static single-page app (PWA). No backend. |
| Language | TypeScript, strict mode |
| Framework | React with Vite |
| Routing | React Router |
| State | Zustand for UI state and progress (persist middleware). Simulation state is NOT in React state. |
| Styling | Tailwind CSS with CSS variables as design tokens |
| UI primitives | Radix UI (or shadcn/ui built on it) |
| Scene rendering | One custom SVG renderer driven by the engine clock |
| Pan and zoom | d3-zoom (math only) |
| Content | MDX plus typed data validated with Zod at build time |
| Search | MiniSearch or Fuse.js (offline) |
| Persistence | localStorage behind a persistence interface, versioned schema |
| Offline | vite-plugin-pwa |
| Tests | Vitest (unit, golden logs, property), Testing Library, Playwright with axe |
| Deploy | Static host (Cloudflare Pages or Vercel), preview per branch |

Why no backend: every simulation is deterministic and runs in the browser; progress is per device; no server means zero cost, no security surface, and offline support. A backend is justified only for accounts, sync, classroom analytics or leaderboards (all out of scope). Persistence sits behind an interface so a backend could be added later.

Why custom SVG: scenes have tens of elements, not thousands, so Canvas gains nothing. SVG scales crisply, carries accessible labels, themes with CSS, and is easy to hit-test for the packet inspector. React Flow would tie packet animation to React renders and create two renderers. Trade-off accepted: more initial renderer work.

## 2. Layering and boundaries

```
src/
  engine/       simulation core: clock, scheduler, event log, snapshots, network model, seeded random, failure injector
  protocols/    one folder per protocol module (tcp, dns, dvr, lsr, crc, arq, ...). Pure TypeScript.
  renderer/     SVG scene renderer, layout adapters, packet and node components
  features/     player, timeline, inspector, topology editor, quiz, search, calculators
  content/      modules, topics, lessons (mdx), questions, glossary, panels, scenarios
  ui/           design system components and tokens
  state/        progress, settings, persistence interface
  app/          app shell, routes, providers
  tests/        shared test helpers, e2e specs
docs/           project documents (this folder)
```

Dependency rules (enforced by lint rules from Phase 0):

1. `engine` and `protocols` import nothing from React, the DOM, `renderer`, `features`, `ui`, `state`, `content`, or `app`.
2. `protocols` may import `engine` types and functions. `engine` never imports a specific protocol.
3. `renderer` may import `engine` types (scene graph) but never protocol internals.
4. `content` references simulations by id string only.
5. `features` may import `renderer`, `ui`, `state`, `engine`. Nothing imports `features` except `app`.
6. All persistence goes through `state/persistence` (one interface).

## 3. System view

```mermaid
flowchart LR
  subgraph Build[Build time]
    MDX[MDX lessons and data] --> ZOD[Zod validation]
    ZOD --> BUNDLE[Vite bundle plus PWA manifest]
  end
  BUNDLE --> CDN[Static host]
  CDN --> SW[Service worker cache]
  subgraph Browser[User browser]
    SW --> APP[React app shell]
    APP --> UI[Pages and design system]
    UI --> PLAYER[Simulation player]
    PLAYER --> ENGINE[Engine and protocol modules]
    ENGINE --> SCENE[Semantic scene graph]
    SCENE --> ADAPT[Layout adapters]
    ADAPT --> RENDER[SVG renderer]
    UI --> STORE[State store]
    STORE --> LS[(localStorage progress)]
  end
```

## 4. Simulation engine (summary; full spec in `docs/SIMULATION_ENGINE_SPEC.md` when written)

Decision: a deterministic, event-sourced, discrete-event engine. Each simulation is a pure protocol module running in a shared network model and scheduler. A run is recorded as an immutable event log; the player, timeline, inspector and renderer are views of that log at a chosen moment.

| Component | Responsibility |
| --- | --- |
| Network model | Nodes, links (delay, bandwidth, loss, MTU, up/down), seeded random generator for loss and corruption |
| Scheduler | Priority queue of timed events on a virtual clock (ms, or rounds for routing) |
| Protocol module | Pure function (node state, incoming event) → (new state, emitted events and packets, timers); declares states, packet schemas, assumptions |
| Packet model | Header stack by layer; each field has name, value, bit width, plain-language meaning; checksums and CRCs computed, never faked |
| Event log | Ordered records: id, virtual time, type, actors, packet reference, human-readable template; periodic state snapshots for fast seek |
| Failure injector | Rules such as "drop the 2nd SYN-ACK", "corrupt bit 5", "link B–C down at t=40" applied by the network model |
| Scene builder | (log, time t) → semantic scene: actors, packets in flight with progress 0..1, state chips, highlights |
| Player | Maps wall-clock time and speed multiplier to virtual time; play, pause, step, seek, restart |
| Renderer | Draws a scene with the chosen layout adapter; handles hit-testing |

Run model: on any parameter change the engine re-runs the scenario to completion and stores the log; the player scrubs through it. When the user intervenes mid-run, the engine forks: truncate the log at the current step, restore the nearest snapshot, apply the intervention, continue. No live mutation.

Time models: packet-level virtual milliseconds (TCP lifecycle, ARQ, DNS); synchronous rounds (DVR, LSR); per-RTT steps (congestion control, labelled as such).

Animation never decides behaviour: a slow device drops frames, not packets.

Build order caution: do not generalize the engine before two real clients exist. Phase 3 builds it from SIM-18 (TCP lifecycle) and SIM-05 (CRC); extract shared pieces after both work.

## 5. Responsive strategy

Decision: describe each scene once as a semantic scene graph; a layout adapter chooses the arrangement per device. The scene never contains pixel positions.

| Layout | Used when | Behaviour |
| --- | --- | --- |
| Horizontal | Desktop, landscape tablet | Actors left to right, time flows down (sequence-diagram style) |
| Vertical | Phone portrait | Same actors stacked top to bottom; packet labels on the lane |
| Pan-zoom canvas | Topologies at any width | Pinch, drag, wheel; follow-the-packet auto-pan; tap a node to focus and open its table in a bottom sheet |

Rules: same actor order, step numbers, colours and event text on every layout; layouts respond to container size, not only screen size; large tables open in a sheet with sticky first column; nothing relies on hover; panning happens only inside the canvas.

## 6. Data and content

All content is typed data in the repository, validated by Zod at build time (a typo fails the build). Adding a lesson never requires engine changes. Entities and fields are defined in `docs/DATA_MODEL.md` (to be written in Phase 2). Shareable URL state (scenario id + changed parameters + step index) is encoded in the URL hash and parsed against a schema before use.

## 7. Cross-cutting concerns

| Concern | Approach |
| --- | --- |
| Performance | Code-split per simulation (lazy), bundle size budget in CI, cap rendered packets |
| Offline | Service worker precaches shell and content; simulations are pure code |
| Errors | Each simulation in an error boundary; failure shows a message and a link to the text lesson |
| Privacy | No analytics by default |
| Security | No user-generated content from other users; URL state validated by schema |
| Accessibility | Every simulation has a text transcript, keyboard controls (Space, arrows), reduced-motion switches to step mode |

## 8. Correctness strategy

- Golden-log tests: each scenario's event log equals a reviewed expected log; same seed gives identical logs.
- Cross-checks: DVR equals Bellman-Ford; LSR trees equal Dijkstra; subnetting matches published examples; CRC detects all single-bit errors; TCP transitions match the state diagram.
- Property tests on random graphs where practical.
- "Faithful" is awarded only when tests cross-check against a reference. Every simulation documents what it leaves out.

## 9. Known risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Over-generalizing the engine early | Build from two concrete clients, then extract |
| Responsive adapters on topologies | Prototype vertical lane layout and pan-zoom in Phase 3 before simulations depend on them |
| iOS Safari SVG and gesture quirks | Test on a real iPhone from Phase 3 |
| Low-end phone performance | Lazy loading, packet cap, size budget |
| AI-generated code drifting from this architecture | Boundary lint rules, small tasks, tests as the gate, AGENT_RULES |

## 10. Decision log

Add newest entries at the bottom. Format: date — decision — reason — who approved.

| Date | Decision | Reason | Approved by |
| --- | --- | --- | --- |
| 2026-12-06 | Frontend-only static PWA, no backend | Deterministic sims, local progress, zero cost, offline | Project author |
| 2026-12-06 | Custom SVG renderer over React Flow or Canvas | Single renderer, deterministic animation, accessibility | Project author |
| 2026-12-06 | Event-sourced deterministic engine with fork-on-intervention | Rewind, share links, testability | Project author |
| 2026-12-06 | Semantic scene graph + layout adapters for responsive design | One scene meaning across devices | Project author |
| 2026-12-06 | Phase 0 dependency versions locked: `react@19.3.1`, `react-dom@19.3.1`, `react-router@8.5.3`, `zustand@5.1.0`, `vite@8.4.1`, `@vitejs/plugin-react@6.3.1`, `tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`, `eslint@10.16.0`, `typescript-eslint@8.74.0`, `eslint-plugin-react-hooks@7.1.1`, `eslint-plugin-boundaries@7.4.5`, `prettier@3.10.2`, `vitest@5.1.2`, `jsdom@31.0.1`, `@testing-library/react@16.3.3`, `@testing-library/jest-dom@8.0.0`, `@playwright/test@1.65.2`, `@axe-core/playwright@4.14.1` | Baseline Phase 0 stack approved and recorded at exact installed versions | Project author |
| 2026-12-06 | Pin `typescript@^5.9.0` (`5.9.3` installed) | `typescript-eslint@8.74.0` requires `typescript >=4.8.4 <6.1.0` while `7.0.2` is latest | Project author |
| 2026-12-06 | Include `@eslint/js@10.0.1`, `eslint-config-prettier@10.1.9`, `globals@17.15.0` | Required for ESLint v10 flat config, Prettier rule conflict disabling, and browser globals | Project author |
| 2026-12-06 | Set initial JS entry bundle budget to `150 kB` gzipped | Prevent early bundle bloat; revisit in Phase 1 and Phase 3 | Project author |
| 2026-12-06 | Chromium-only Playwright E2E in Phase 0 | Fast baseline smoke + axe checks now; WebKit/iPhone and Firefox added in Phase 8 | Project author |
| 2026-12-06 | Host static PWA on Vercel with GitHub Actions CI | Zero-cost static hosting with preview deploys and SPA rewrites | Project author |
| 2026-12-07 | Scope reduced to Basic v1 (`docs/BASIC_V1_SCOPE.md`) | Deliver 50-topic syllabus + 8 core simulations cleanly for faculty review before v2 expansion | Project author |
