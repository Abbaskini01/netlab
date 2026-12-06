# CODING STANDARDS — NetLab

## 1. Language and tooling

- TypeScript with `strict` enabled. No `any` (use `unknown` and narrow). No `@ts-ignore` without a comment explaining why and a linked task to remove it.
- ESLint and Prettier configured in Phase 0; formatting is automatic, never debated in review.
- Node version and package manager are pinned in Phase 0 (`.nvmrc`, `packageManager` field).
- Library versions are chosen at Phase 0, recorded in `docs/ARCHITECTURE.md` decision log, and not changed without approval.

## 2. Naming and files

| Item | Convention | Example |
| --- | --- | --- |
| React components | PascalCase file, one component per file | `PacketInspector.tsx` |
| Hooks | `useThing.ts` | `usePlayer.ts` |
| Non-component modules | camelCase or kebab-case, consistent per folder | `eventLog.ts` |
| Types and interfaces | PascalCase, no `I` prefix | `EventRecord` |
| Constants | UPPER_SNAKE_CASE for true constants | `MAX_VISIBLE_PACKETS` |
| Protocol folders | lower-case protocol name | `src/protocols/tcp/` |
| Simulation ids | `SIM-NN` in docs, `sim-nn-slug` in code | `sim-18-tcp-lifecycle` |
| Tests | next to the code as `*.test.ts(x)`; e2e in `tests/e2e` | `crc.test.ts` |
| Named exports | preferred over default exports | `export function runScenario` |

Maximum file length about 300 lines; split before it grows. Maximum function length about 50 lines; extract helpers.

## 3. Architecture rules in code

- Respect the dependency rules in `docs/ARCHITECTURE.md` section 2. Boundary lint rules (for example `eslint-plugin-boundaries` or `no-restricted-imports`) are set up in Phase 0 and must stay green.
- Engine and protocol code is pure: same inputs, same outputs, no side effects, no globals, no `Date.now()`, no `Math.random()`.
- Data flows one way: parameters + seed + failure rules → run → event log → scene → renderer.
- Functions that compute networking results (CRC, checksum, subnetting, Dijkstra, Bellman-Ford) are small, pure, individually exported, and tested against known answers.

## 4. React and UI

- Components are small and presentational where possible; logic lives in hooks or in the engine.
- No simulation state in React state or Zustand; React holds only the player position and UI toggles.
- Use design tokens (CSS variables) for colours, spacing, radii and type; no raw hex in components.
- Every interactive element has an accessible name, keyboard support and a visible focus style.
- Animations respect `prefers-reduced-motion`.
- Lazy-load each simulation (`React.lazy`) and wrap it in an error boundary.

## 5. Types for content and data

- Content shapes are Zod schemas; TypeScript types are inferred from them (`z.infer`).
- Anything read from outside the code (URL hash, imported progress, MDX frontmatter) is parsed with a schema before use.
- Persisted data has a `schemaVersion` and a migration function.

## 6. Testing standards

- Test first for engine and protocol code.
- Unit tests assert known-answer values from `docs/TEST_VECTORS.md`; never assert a value you computed by running the code under test.
- Golden-log tests compare the full event log with a reviewed expected file; updating a golden file requires a human review note in the commit message.
- Component tests use Testing Library and query by role and label, not by class or test id unless unavoidable.
- E2E tests (Playwright) cover scripted runs at 360, 390, 768, 1024 and 1440 px and run axe.
- A bug fix starts with a failing test that reproduces it.

## 7. Error handling and logging

- Engine functions return typed results or throw typed errors with clear messages; they never swallow errors.
- UI shows a friendly message and a way back to the lesson text; it never shows a blank screen.
- No `console.log` left in committed code. Use a small logger wrapper that is silent in production.

## 8. Git

- Branch per phase (`phase-3-engine`), optionally a worktree; short-lived sub-branches per task are fine.
- Commit messages: `type(scope): summary` with types `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, `perf`. Example: `feat(tcp): add three-way handshake state machine`.
- One logical change per commit. Tests and code that belong together are in the same commit.
- Do not commit generated build output, `node_modules`, `.env`, or large binary files.
- Every task ends with `npm run verify` green before the commit.

## 9. Documentation in code

- Public functions in `engine` and `protocols` have a short doc comment: what it does, inputs, outputs, reference used (name the textbook chapter or RFC number, never paste its text).
- Protocol modules start with a header comment listing states, events, assumptions and what is left out.
- Do not narrate obvious code; comment the "why".

## 10. Performance

- Cap rendered packets (default maximum in `ARCHITECTURE`/design docs when defined); collapse extras into a counter.
- Avoid re-running scenarios on every keystroke; debounce parameter changes.
- Initial bundle size budget is set in Phase 0 and checked in CI.

## 11. Dependencies

- Prefer the platform and small utilities over new libraries.
- Adding a dependency requires approval (see `AGENT_RULES_AND_GUARDRAILS.md`).
