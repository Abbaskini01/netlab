# PRD — NetLab Product Requirements

> **Scope override:** `docs/BASIC_V1_SCOPE.md` overrides this document wherever they conflict.

Status: v1.0 (planning baseline). Owner: the project author. Changes require human approval.

## 1. Vision

NetLab is an interactive Computer Networks laboratory where users run protocols instead of reading about them. Every protocol is a deterministic simulation producing real header fields, sequence numbers and checksums that the user can pause, step, rewind, break and inspect. It follows the VTU Computer Networks syllabus and links each concept to how it appears in production systems.

Tagline: *Don't memorize the network. Run it.*

## 2. Problem

- Networking is taught through static diagrams and definitions; students memorize layers and cannot explain what happens when a page loads.
- Existing tools are either heavy device simulators (configuration-focused, vendor-specific) or small single-topic demos with no learning path.
- Developers use TCP, DNS and HTTP daily but lack a mental model of failures (timeouts, retransmission, stale DNS, congestion).
- Phones are an afterthought in most networking tools.

## 3. Users

| Persona | Needs | Default depth |
| --- | --- | --- |
| VTU student (studies mostly on a phone, exam focus) | Understand each module, solve numericals (CRC, subnetting, DVR, LSR, slow start), track syllabus coverage | Beginner → Intermediate |
| Backend developer | Correct mental model for debugging and system design interviews | Intermediate → Advanced |
| Faculty (secondary, not built for in v1) | Open a prepared scenario by link and demonstrate in class | Any |

## 4. Product principles

1. Simulate, don't decorate: every animation represents real protocol behaviour.
2. Break it on purpose: failure injection and parameter control in every simulation.
3. One engine, one interface: identical controls, timeline and packet inspector everywhere.
4. State limits honestly: fidelity badge and assumptions on every simulation.
5. Industry connection only where genuine; weak connections get no panel.
6. Mobile equals desktop in learning value.
7. Local-first, no accounts, no backend, no paid APIs, no runtime LLM.

## 5. Scope

### In scope for v1 (MVP, then v1.1 and v1.2)

Full five-module VTU syllabus as lessons; 27 simulations in releases; calculators; quizzes; progress tracking; real-world panels; offline PWA.

### Out of scope (do not build unless this document changes)

Live packet capture; real device emulation; Cisco CLI training; AI chat tutor; user accounts, sync or leaderboards; backend services; 3D visualization; multiplayer labs; paid third-party APIs.

## 6. Feature list (IDs are used across all documents)

Priority: P0 = MVP, P1 = v1.1, P2 = v1.2 or later. Complexity: L, M, H.

| ID | Feature | Priority | Complexity |
| --- | --- | --- | --- |
| F01 | Dashboard (continue learning, syllabus coverage per module) | P0 | M |
| F02 | Learning path (five modules, prerequisites, completion state) | P0 | L |
| F03 | Three-depth lesson reader (Beginner / Intermediate / Advanced) | P0 | M |
| F04 | Glossary and global offline search | P0 | M |
| F05 | Inline knowledge checks | P0 | L |
| F06 | Quiz bank (MCQ, numeric auto-checked, order-the-steps, label-the-header; exam mode) | P0 | M |
| F07 | Progress tracking and syllabus checklist (local) | P0 | L |
| F08 | Practical challenges graded by engine predicates | P1 | H |
| F09 | Bookmarks and notes | P2 | L |
| F10 | Simulation player (play, pause, step, step back, restart, speed 0.25x–4x) | P0 | M |
| F11 | Event timeline synchronized with the animation | P0 | M |
| F12 | Packet inspector (layered headers, real field values, plain-language meaning) | P0 | M |
| F13 | Topology editor (add nodes/links, set cost, delay, loss, bandwidth) | P0 | H |
| F14 | Parameter panel | P0 | M |
| F15 | Failure injection (drop, delay, corrupt, duplicate, reorder, link down, node down) | P0 (basic) | M |
| F16 | Fidelity badge and assumptions list | P0 | L |
| F17 | Scenario presets and shareable URL state | P1 | M |
| F18 | Compare mode (two runs side by side) | P1 | M |
| F19 | Responsive scene adapters (horizontal, vertical, pan-zoom) | P0 | H |
| F20 | Real-World panel per lesson | P0 | L |
| F21 | "What happens when you open a URL" capstone | P0 (last in MVP) | M |
| F22 | System design cards | P1 | L |
| F23 | Interview question bank | P1 | L |
| F24 | Troubleshooting playbook | P1 | M |
| F25 | Subnet and VLSM calculator | P0 | M |
| F26 | CRC, Hamming, checksum, parity calculators with step-by-step working | P0 | M |
| F27 | Protocol Playground (header editor with live checksum) | P1 | M |
| F28 | Routing table lab (longest-prefix match) | P1 | L |
| F29 | Installable PWA, offline | P1 | M |
| F30 | Themes (dark, light, high contrast) | P0 | L |
| F31 | Accessibility baseline (keyboard, reduced motion; transcripts in P1) | P0 | M |
| F32 | Export (PNG, copy timeline, cheat sheet) | P2 | M |
| F33 | Classroom mode | P2 | M |
| F34 | Kannada and Hindi localization | P2 | H |

## 7. Simulations

Fidelity classes: **Faithful** (implements the specified rules; outputs match a reference), **Simplified model** (real mechanism, simplified environment), **Conceptual** (illustrative values).

| ID | Simulation | Module | Fidelity | Release |
| --- | --- | --- | --- | --- |
| SIM-01 | Encapsulation Visualizer (OSI and TCP/IP views) | 1 | Simplified model | MVP |
| SIM-02 | Packet Switching Lab (datagram, virtual circuit, circuit) | 1, 3 | Simplified model | MVP |
| SIM-03 | Line Coding Viewer | 1 | Faithful | v1.1 |
| SIM-04 | Topology, Media and Network Types Explorer | 1 | Conceptual | v1.1 |
| SIM-05 | Error Detection Lab (parity, Hamming, CRC, checksum) | 2 | Faithful | MVP |
| SIM-06 | Framing and HDLC Lab | 2 | Faithful | v1.1 |
| SIM-07 | Sliding Window ARQ (Stop-and-Wait, Go-Back-N, Selective Repeat) | 2 | Simplified model | MVP |
| SIM-08 | Multiple Access Lab (ALOHA, CSMA/CD, CSMA/CA, polling, token) | 2 | Simplified model | v1.1 |
| SIM-09 | PPP State Machine | 2 | Conceptual | v1.2 |
| SIM-10 | Subnetting Lab | 3 | Faithful | MVP |
| SIM-11 | IP Header and Fragmentation Lab (IPv4, IPv6) | 3 | Faithful | v1.1 |
| SIM-12 | Forwarding and Longest Prefix Match | 3 | Faithful | v1.1 |
| SIM-13 | Distance Vector Routing (RIP skin) | 3 | Faithful (rounds) | MVP |
| SIM-14 | Link State Routing (OSPF skin) | 3 | Faithful (rounds) | MVP |
| SIM-15 | Path Vector and BGP Lab | 3 | Simplified model | v1.1 |
| SIM-16 | Multicast Tree (MOSPF) | 3 | Simplified model | v1.2 |
| SIM-17 | UDP and Multiplexing | 4 | Simplified model | v1.1 |
| SIM-18 | TCP Connection Lifecycle | 4 | Faithful (state machine) | MVP |
| SIM-19 | TCP Reliability and Flow Control | 4 | Simplified model | MVP |
| SIM-20 | TCP Congestion Control (cwnd chart) | 4 | Simplified model (per RTT) | MVP |
| SIM-21 | DNS Resolution | 5 | Simplified model | MVP |
| SIM-22 | HTTP Lab | 5 | Simplified model | v1.1 |
| SIM-23 | FTP Lab | 5 | Simplified model | v1.2 |
| SIM-24 | Email Flow (SMTP, POP3, IMAP) | 5 | Simplified model | v1.1 |
| SIM-25 | Telnet vs SSH | 5 | Conceptual (crypto not computed) | v1.1 |
| SIM-26 | URL-to-Page Capstone | 5 | Simplified model | MVP (after SIM-18, SIM-21) |
| SIM-27 | Client-Server Socket Lab | 5 | Conceptual | v1.1 |

MVP simulations (12): SIM-01, 02, 05, 07, 10, 13, 14, 18, 19, 20, 21, 26.

## 8. Learning experience requirements

- Every lesson follows: Hook → Predict → Run → Explain → Break it → Check → Connect.
- Three depths per lesson change the explanation and the amount of detail on screen, never the simulation itself.
- Numerical answers (CRC, checksum, subnetting, DVR, LSR, slow start) are computed by the engine and shown step by step in the format used in VTU answers.
- Real-World panel (when connection strength is Strong or Moderate): practical example, system design link, common problem with a visible symptom, interview angle. Maximum 150 words per section.
- "Try it for real" cards give a copyable command (for example `dig +trace`, `traceroute`, `curl -v`) as static text; the app never runs them.

## 9. Information architecture

Five top-level destinations: Home, Learn, Labs, Real World, Practice. Glossary and Reference live behind global search and a Reference page. Core routes: `/`, `/learn`, `/learn/:module`, `/learn/:module/:topic`, `/labs`, `/labs/:sim`, `/real-world`, `/real-world/url-to-page`, `/practice`, `/reference`.

Lesson page: header (topic, depth toggle, fidelity badge) → stage (simulation) → control bar → inspector and timeline (side panels on desktop, bottom sheet on mobile) → explanation column → knowledge check → Real-World panel.

## 10. Non-functional requirements

| Area | Requirement |
| --- | --- |
| Devices | Desktop, laptop, tablet, Android and iOS phones; tested at 360, 390, 768, 1024, 1440 px |
| Offline | Works offline after first load (PWA from v1.1; app must not require network at runtime from MVP) |
| Performance | Lazy-load each simulation; initial bundle within a budget set in Phase 0 and checked in CI |
| Accessibility | Keyboard-only and touch-only operation; reduced motion; text transcript per simulation; no critical axe violations |
| Determinism | Same scenario + seed + parameters produce an identical event log |
| Privacy | No analytics by default, no accounts, progress stored locally only |
| Cost | Zero hosting cost; no paid APIs |

## 11. Success criteria

- All five modules covered; every syllabus topic has a lesson and its interactive element (stubs allowed until its release).
- Every MVP simulation passes known-answer tests and has a normal scenario plus at least two failure scenarios.
- Phone and desktop show identical step counts and event text for every simulation.
- The demo sequence (see `docs/PHASE_PLAN.md`, Phase 9) runs end to end.

## 12. Risks (summary)

Scope creep; oversimplified protocol behaviour; over-engineered engine; touch-friendly topology editing; low-end phone performance; AI-generated code drifting from the architecture. Mitigations are in `docs/ARCHITECTURE.md` and `docs/AGENT_RULES_AND_GUARDRAILS.md`.
