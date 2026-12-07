# DESIGN SYSTEM — NetLab

Status: v1.0, written for Phase 1. Changes need human approval. All colour values below are starting proposals: the agent must verify contrast (WCAG AA: 4.5:1 for text, 3:1 for large text and UI borders) in both themes and adjust values if any pair fails, recording the change in the PROGRESS_LOG.

## 1. Principles

1. Calm, dense, precise: a developer-tool feel that never feels like a notes website. Beginners are helped by plain words and the depth toggle, not by a childish look.
2. Dark-first, with light and high-contrast themes.
3. Colour never carries meaning alone: every colour-coded item also has a text label, icon or shape.
4. Mobile and desktop are designed together; layouts respond to container width.
5. Motion explains, never decorates; everything respects reduced motion.
6. Tokens only: no hard-coded colours, sizes or shadows in components.

## 2. Tokens

Defined once as CSS variables in `src/ui/tokens.css`, exposed to Tailwind v4 through `@theme`. Themes switch by a `data-theme` attribute on `<html>` (`dark`, `light`, `contrast`), defaulting to the user's system preference and remembered in settings.

### 2.1 Colour (semantic names; values are proposals)

| Token | Dark | Light | High-contrast | Use |
| --- | --- | --- | --- | --- |
| `--bg` | #0B0F14 | #FFFFFF | #000000 | page background |
| `--surface` | #121923 | #F5F7FA | #000000 | cards, panels |
| `--surface-raised` | #1A2431 | #FFFFFF | #0A0A0A | sheets, popovers |
| `--border` | #586A80 | #7B8A9B | #FFFFFF | interactive boundaries, card outlines |
| `--border-subtle` | #2A3646 | #C9D2DC | #B3B3B3 | decorative dividers only |
| `--text` | #E6EDF3 | #0F1720 | #FFFFFF | body text |
| `--text-muted` | #9AA7B4 | #4B5968 | #E0E0E0 | secondary text |
| `--accent` | #4C9AFF | #0B5FD1 | #66B2FF | primary actions, focus, links |
| `--accent-contrast` | #06121F | #FFFFFF | #000000 | text on accent |
| `--success` | #3DD68C | #17794A | #3DD68C | passed, correct, delivered |
| `--warning` | #F5B942 | #8A5A00 | #F5B942 | caution, retransmit, timeout |
| `--danger` | #FF6B6B | #B3261E | #FF6B6B | loss, error, corrupted |
| `--focus-ring` | #4C9AFF | #0B5FD1 | #66B2FF | 2 px outline plus 2 px offset |

High-contrast theme: pure black background, white text, 2 px borders, accent #66B2FF, no translucent surfaces, and reuses the dark-theme layer colours L1–L7 (all >= 6.75:1 on `#000000`).

### 2.2 Layer colours (used for headers, packets, lanes everywhere)

The same colour means the same layer on every screen. Every use includes the layer name or number as text.

| Layer | TCP/IP name | OSI number | Dark | Light |
| --- | --- | --- | --- | --- |
| Physical | Physical | L1 | #9AA7B4 | #5B6773 |
| Data link | Link | L2 | #B48EF0 | #6B3FC4 |
| Network | Internet | L3 | #4C9AFF | #0B5FD1 |
| Transport | Transport | L4 | #3DD68C | #17794A |
| Session | (Application) | L5 | #F5B942 | #8A5A00 |
| Presentation | (Application) | L6 | #F58FB4 | #B0306A |
| Application | Application | L7 | #FF8A5B | #B34A1A |

### 2.3 Spacing, radius, type, motion

| Group | Values |
| --- | --- |
| Spacing | 8-pt scale: 4, 8, 12, 16, 24, 32, 48, 64 |
| Radius | 6 (controls), 10 (cards), 16 (sheets), full (pills) |
| Border | 1 px default, 2 px for focus and high contrast |
| Shadow | none in dark; one subtle elevation in light for sheets and popovers only |
| Font | system sans stack for text; system monospace stack for fields, addresses, code. No web fonts and no runtime font downloads (offline and no external requests). |
| Type scale (rem) | 0.75, 0.875, 1 (body), 1.125, 1.25, 1.5, 2; line height 1.5 body, 1.25 headings |
| Motion | 120 ms (micro), 200 ms (panels), ease-out; disabled or replaced by instant changes when `prefers-reduced-motion` is set |
| Breakpoints | phone below 640, tablet 640–1023, desktop 1024 and up; components use container queries where layout depends on available width |

## 3. Components for Phase 1

Primitives, each with keyboard support, visible focus, accessible name, 44 px minimum touch target and all four states (default, hover where applicable but never required, active, disabled):

| Component | Notes |
| --- | --- |
| Button | primary, secondary, ghost, danger; icon-only variant requires an accessible label |
| Card | surface with optional header and footer |
| Tabs | keyboard arrow navigation |
| Sheet | bottom sheet on phone, side panel on desktop; draggable handle on phone; focus trap and Escape to close |
| Tooltip | optional extra only; anything important is also visible without hover |
| Badge | used for fidelity badge (Faithful, Simplified model, Conceptual), release tag, layer label |
| Toggle and segmented control | depth toggle (Beginner / Intermediate / Advanced), theme switch |
| ProgressRing and ProgressBar | syllabus coverage per module |
| Skeleton and EmptyState | loading and empty content |
| ErrorBoundaryFallback | message plus a link back to the lesson text |

If Radix UI (or any new library) is wanted for Sheet, Tabs or Tooltip, the agent must ask first with name, size impact and an alternative (hand-written accessible components are acceptable).

## 4. App shell

| Viewport | Navigation |
| --- | --- |
| Phone | bottom tab bar with 5 items (Home, Learn, Labs, Real World, Practice); search icon in a top bar; content scrolls under the tab bar with safe-area padding for iPhone |
| Tablet | collapsible side rail with icons and labels |
| Desktop | persistent left sidebar with the 5 destinations, top bar with global search (Ctrl/Cmd-K), theme switch |

Rules: no horizontal page scroll at 360 px; content max width about 1200 px on desktop; one primary action per screen region; the shell stays stable while routes change.

## 5. Simulation visual language (used from Phase 3)

Defined now so the shell and engine agree.

| Element | Rule |
| --- | --- |
| Packet | rounded rectangle with a layer-coloured header stripe and a short label (for example "SYN seq=1000"); size fixed per layout |
| Lost packet | fades out with a visible cross and text "lost" in the timeline |
| Corrupted packet | shows a flipped-bit marker and "corrupted" |
| Node or actor | label above, state chip below (for example "ESTABLISHED"), highlight ring when active |
| Link | thin line; dashed when down; label shows delay and loss when edited |
| Source and destination | text labels "src" and "dst" plus highlight, never colour alone |
| Timeline row | step number, virtual time, plain-language sentence, layer tag |
| Fidelity badge | always visible in the lesson header: Faithful, Simplified model or Conceptual, with an info button that opens the assumptions list |

## 6. Accessibility baseline

- Contrast AA for all text and UI boundaries in all three themes, checked by automated tests where feasible and by hand for the layer colours.
- Everything operable with keyboard (Tab order follows reading order, Space and Enter activate, Escape closes sheets) and with touch.
- Visible focus ring on every interactive element.
- `prefers-reduced-motion` honoured; `prefers-color-scheme` used for the first-run theme.
- Landmarks (`header`, `nav`, `main`) and one `h1` per page.
- Icons that carry meaning have text alternatives.

## 7. Phase 1 deliverables

1. `src/ui/tokens.css` and theme switching (dark, light, high contrast) with the setting persisted through the persistence interface.
2. The primitives in section 3 with component tests.
3. The app shell in section 4 with five routes, each a titled stub.
4. Home dashboard with placeholder module cards and syllabus progress rings using fake data clearly marked as placeholder.
5. Hidden `/styleguide` route showing every token and component in every theme.
6. Playwright checks at 360 and 1440 px for navigation, no horizontal scroll and zero serious or critical axe violations in each theme.
7. A contrast check script or test for the token pairs, including the seven layer colours on both backgrounds.

## 8. Out of scope for Phase 1

Simulation rendering, lesson content, real syllabus data, quiz UI, localization, animations beyond basic transitions.