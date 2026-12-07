# CONTENT REVIEW — NetLab (Basic v1)

This log lists every syllabus topic in `src/content/module1.ts`–`src/content/module5.ts` that states a specific numeric value, header size, port number, hop limit, timer, or formula, for textbook and faculty verification.

Status key:
- `ok` — standard, well-established RFC / textbook constant.
- `verify` — check against the target VTU scheme / textbook edition.

| Topic ID | Title | Specific numeric or protocol claims | Status |
| --- | --- | --- | --- |
| `m1-networks` | Networks | Full mesh links = `n(n - 1) / 2` (5 nodes = 10 links) | `ok` |
| `m1-osi-model` | OSI model | 7 OSI layers; 5-layer pedagogical TCP/IP model | `ok` |
| `m1-physical-layer-intro` | Introduction to physical layer | Nyquist `2 * B * log2(L)` (3 kHz, 4 levels = 12 kbps); Shannon `B * log2(1 + SNR)` | `ok` |
| `m2-error-detection-intro` | Error detection and correction (introduction) | Ethernet / Wi-Fi 32-bit CRC trailer | `ok` |
| `m2-block-coding` | Block coding | Detection `d_min >= s + 1`; correction `d_min >= 2t + 1`; even parity `d_min = 2`; SECDED `d_min = 4` | `ok` |
| `m2-cyclic-codes` | Cyclic codes | `(r + 1)`-bit generator appends `r` zeros; Ethernet 4-byte FCS (CRC-32) | `ok` |
| `m2-framing` | Framing | Bit stuffing flag `01111110`; stuff `0` after 5 consecutive `1`s | `ok` |
| `m2-error-control` | Error control | Go-Back-N max window `2^m - 1` (`m=3 -> 7`); Selective Repeat max window `2^(m - 1)` | `ok` |
| `m2-ppp` | Point-to-Point Protocol | PPP flag byte `0x7E` | `ok` |
| `m3-ipv4-address` | IPv4 address | 32-bit address; Class A/B/C 8/16/24-bit prefixes; `/24` = 254, `/25` = 126, `/26` = 62, `/30` = 2 usable hosts | `ok` |
| `m3-ipv4-datagram` | IPv4 datagram | 20-byte minimum header without options | `ok` |
| `m3-ipv6-datagram` | IPv6 datagram | 128-bit address (eight 16-bit hex groups); 40-byte fixed base header | `ok` |
| `m3-rip` | RIP | Infinity = 16 hops (max 15 hops); 30-second periodic update interval | `verify` |
| `m3-ospf` | OSPF | Backbone area = Area 0 (`0.0.0.0`) | `ok` |
| `m4-transport-intro` | Introduction and transport layer protocols | 16-bit ports (`0–65535`); well-known `0–1023`, registered `1024–49151`, dynamic `49152–65535` | `ok` |
| `m4-udp` | UDP | Fixed 8-byte header (four 16-bit fields) | `ok` |
| `m4-tcp-services` | TCP services and features | 32-bit sequence numbers | `ok` |
| `m4-tcp-segments` | TCP segments | 20-byte minimum header without options; 4-bit Data Offset; 16-bit Window/Checksum; 6 classic flags | `ok` |
| `m4-tcp-error-control` | TCP error control | Fast Retransmit triggered by 3 duplicate ACKs | `ok` |
| `m5-www-http` | World Wide Web and HTTP | HTTP TCP port 80, HTTPS TCP port 443; status ranges `2xx`/`3xx`/`4xx`/`5xx` | `ok` |
| `m5-ftp` | FTP | Control TCP port 21, active data TCP port 20; 2 separate TCP connections | `ok` |
| `m5-email` | Electronic mail | SMTP relay TCP port 25; 7-bit ASCII base format | `ok` |
| `m5-dns` | DNS | UDP/TCP port 53 | `ok` |
| `m5-telnet` | TELNET | TCP port 23 | `ok` |
| `m5-ssh` | SSH | TCP port 22 | `ok` |
