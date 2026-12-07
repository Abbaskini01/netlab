# VTU SYLLABUS MAPPING — NetLab

> **Scope override:** `docs/BASIC_V1_SCOPE.md` overrides this document (especially the release column) wherever they conflict.

Every topic below must appear exactly once in the in-app syllabus checklist (F07). "Light" means a small interactive widget on the shared engine rather than a full simulation. Release: MVP, v1.1, v1.2 (see `docs/PHASE_PLAN.md`). Until a topic's interactive element ships, its lesson exists as text + static diagram + quiz so the checklist is complete from day one.

Verify against your college's current VTU scheme and academic year; module breakdowns can change between schemes.

## Module 1 — Introduction and Network Models

| Topic | Interactive element | ID | Release |
| --- | --- | --- | --- |
| Data communications | Simplex / half / full duplex flow widget (light) | SIM-04 | v1.1 |
| Networks | Topology explorer: bus, star, ring, mesh; fail a node or link (light) | SIM-04 | v1.1 |
| Network types (LAN, MAN, WAN) | Scale comparison with example devices and latency ranges (light) | SIM-04 | v1.1 |
| Protocol layering | Message travels through layers, headers added at each step | SIM-01 | MVP |
| TCP/IP protocol suite | Five-layer view of the same encapsulation run | SIM-01 | MVP |
| OSI model | Seven-layer view beside TCP/IP mapping | SIM-01 | MVP |
| Introduction to physical layer | Line coding waveform viewer (NRZ, Manchester, Differential Manchester) | SIM-03 | v1.1 |
| Guided media | Twisted pair / coax / fibre explorer, attenuation vs distance (light) | SIM-04 | v1.1 |
| Unguided media and wireless transmission | Radio, microwave, infrared bands; range widget (light) | SIM-04 | v1.1 |
| Packet switching and its types | Datagram vs virtual circuit vs circuit switching side by side | SIM-02 | MVP |

## Module 2 — Data Link Layer

| Topic | Interactive element | ID | Release |
| --- | --- | --- | --- |
| Error detection and correction (introduction) | Inject bit errors; detection or correction succeeds or fails | SIM-05 | MVP |
| Block coding | Hamming distance and codeword explorer; Hamming correction | SIM-05 | MVP |
| Cyclic codes | Step-by-step binary CRC division, receiver check, burst errors | SIM-05 + F26 | MVP |
| Framing | Character and bit stuffing builder | SIM-06 | v1.1 |
| Flow control | Stop-and-Wait and sliding window with adjustable window | SIM-07 | MVP |
| Error control | ARQ with loss and corruption: Stop-and-Wait, Go-Back-N, Selective Repeat | SIM-07 | MVP |
| Connectionless and connection-oriented communication | Comparison lesson with a mini-run of each | SIM-02 + SIM-18 | MVP |
| Data link layer protocols and HDLC | HDLC frame builder; I, S, U frame exchange | SIM-06 | v1.1 |
| Random access | ALOHA, slotted ALOHA, CSMA, CSMA/CD, CSMA/CA with collisions and backoff | SIM-08 | v1.1 |
| Controlled access | Reservation, polling, token passing | SIM-08 | v1.1 |
| Checksum | Internet checksum calculator, step-by-step ones' complement | F26 | MVP |
| Point-to-Point Protocol | PPP phase state machine and frame format | SIM-09 | v1.2 |

## Module 3 — Network Layer

| Topic | Interactive element | ID | Release |
| --- | --- | --- | --- |
| Network layer services | Forwarding vs routing lesson with live forwarding table | SIM-12 | v1.1 |
| Packet switching (network layer) | Datagram forwarding hop by hop with routers' tables | SIM-02 + SIM-12 | MVP |
| IPv4 address | Classful, CIDR, subnetting, VLSM, NAT intro | SIM-10 + F25 | MVP |
| IPv4 datagram | Header field editor, TTL, fragmentation with MTU slider | SIM-11 + F27 | v1.1 |
| IPv6 datagram | IPv6 vs IPv4 header, address compression, tunnelling lesson | SIM-11 + F27 | v1.1 |
| Introduction to routing algorithms | Graph editor with Dijkstra and Bellman-Ford step view | SIM-13 / SIM-14 | MVP |
| Distance Vector Routing (DVR) | Table exchange rounds, convergence, count-to-infinity, split horizon | SIM-13 | MVP |
| Link State Routing (LSR) | LSA flooding, link-state database, Dijkstra tree per router | SIM-14 | MVP |
| Path Vector Routing (PVR) | Path advertisements with loop detection | SIM-15 | v1.1 |
| RIP | DVR with hop-count limit 16 and timers | SIM-13 (RIP skin) | MVP |
| OSPF | LSR with areas and cost metric | SIM-14 (OSPF skin) | MVP |
| BGP | AS-level path vector with local preference and a prefix-hijack scenario | SIM-15 | v1.1 |
| Multicast routing, MOSPF | Shortest-path multicast tree; group join and leave | SIM-16 | v1.2 |

## Module 4 — Transport Layer

| Topic | Interactive element | ID | Release |
| --- | --- | --- | --- |
| Introduction and transport layer protocols | Port multiplexing and demultiplexing between processes | SIM-17 | v1.1 |
| UDP | Datagram plus checksum; loss without recovery; UDP vs TCP compare | SIM-17 | v1.1 |
| TCP services and features | Feature tour on the TCP simulations | SIM-18 / SIM-19 | MVP |
| TCP segments | Segment header inspector with every field explained | SIM-19 + F27 | MVP |
| TCP connections | Three-way handshake, data transfer, four-way close, state machine | SIM-18 | MVP |
| TCP flow control | Receiver window, zero window, window updates | SIM-19 | MVP |
| TCP error control | Retransmission timer, fast retransmit on 3 duplicate ACKs | SIM-19 | MVP |
| TCP congestion control | Slow start, congestion avoidance, Tahoe vs Reno, live cwnd chart | SIM-20 | MVP |

## Module 5 — Application Layer

| Topic | Interactive element | ID | Release |
| --- | --- | --- | --- |
| Introduction and client-server programming | Socket-level client-server exchange (conceptual) | SIM-27 | v1.1 |
| World Wide Web and HTTP | Request/response, persistent vs non-persistent, cookies, conditional GET | SIM-22 | v1.1 |
| FTP | Separate control and data connections; active vs passive | SIM-23 | v1.2 |
| Electronic mail | SMTP, POP3, IMAP path from sender to recipient mailbox | SIM-24 | v1.1 |
| DNS | Cache, resolver, root, TLD, authoritative; recursive vs iterative; TTL | SIM-21 | MVP |
| TELNET | NVT and option negotiation; plaintext view | SIM-25 | v1.1 |
| SSH | Key exchange (simplified), authentication, port-forward tunnel | SIM-25 | v1.1 |

## Capstone (outside the syllabus, built on it)

| Item | Description | ID | Release |
| --- | --- | --- | --- |
| What happens when you open a URL | ARP, DNS, TCP, TLS (labelled bridge topic), HTTP, close | SIM-26 | MVP (after SIM-18 and SIM-21) |

## Coverage summary

- Topics: Module 1 has 10, Module 2 has 12, Module 3 has 13, Module 4 has 8, Module 5 has 7 — 50 syllabus topics in total.
- MVP covers at least one flagship topic in every module plus the high-weight exam topics (CRC, subnetting, DVR/LSR, TCP, DNS).
- v1.1 and v1.2 complete the rest.
