import type { TopicLesson } from './schema';

export const MODULE_2_TOPICS: readonly TopicLesson[] = [
  {
    id: 'm2-error-detection-intro',
    moduleId: 'mod-2',
    order: 1,
    title: 'Error detection and correction (introduction)',
    simulationId: 'sim-05',
    simulationStatus: 'included',
    summary:
      'Single-bit vs burst errors, redundancy bits, and the difference between error detection and forward error correction.',
    notes: [
      'Electrical noise, interference, and fading can flip bits during transmission. In a single-bit error, only one bit in a data unit changes from 0 to 1 or 1 to 0. In a burst error, two or more bits are corrupted; burst length is measured from the first corrupted bit to the last corrupted bit.',
      'To guard against corruption, the sender adds extra redundant bits calculated from the payload before transmission. The receiver runs a matching check on the arrived bits. If the check fails, the receiver knows an error occurred.',
      'Error handling takes two forms. Error detection only determines whether an error happened and typically asks the sender to retransmit. Forward error correction (FEC) adds enough redundancy for the receiver to locate and repair corrupted bits without a round-trip retransmission.',
    ],
    visual: {
      kind: 'table',
      caption: 'Error types and handling strategies',
      headers: ['Concept', 'Meaning', 'Typical action'],
      rows: [
        ['Single-bit error', 'Exactly 1 bit inverted', 'Detected by parity or CRC'],
        ['Burst error', '2 or more bits affected in a span', 'Detected by CRC'],
        ['Error detection', 'Identify corrupted frame', 'Discard and request ARQ'],
        ['Error correction (FEC)', 'Locate and flip bad bits', 'Repair locally without resend'],
      ],
    },
    realWorldNote:
      'Ethernet and Wi-Fi frames use a 32-bit CRC trailer to detect burst errors on the link, while deep-space probes and 5G wireless links combine detection with forward error correction because retransmissions are costly.',
    questions: [
      {
        id: 'm2-ed-q1',
        type: 'mcq',
        prompt:
          'If bits 2 and 6 of an 8-bit frame are flipped during transmission, what is the burst error length?',
        options: ['2 bits', '4 bits', '5 bits', '6 bits'],
        correctIndex: 2,
        explanation:
          'Burst length spans from the first corrupted bit (position 2) through the last corrupted bit (position 6), which is 6 - 2 + 1 = 5 bits.',
      },
      {
        id: 'm2-ed-q2',
        type: 'mcq',
        prompt: 'What distinguishes forward error correction from error detection?',
        options: [
          'FEC requires no redundant bits',
          'FEC enables the receiver to reconstruct corrupted bits without retransmission',
          'FEC only works on optical fibre',
          'Error detection repairs all burst errors automatically',
        ],
        correctIndex: 1,
        explanation:
          'Forward error correction embeds enough redundancy for the receiver to deduce and fix errors locally.',
      },
    ],
  },
  {
    id: 'm2-block-coding',
    moduleId: 'mod-2',
    order: 2,
    title: 'Block coding',
    simulationId: 'sim-05',
    simulationStatus: 'included',
    summary:
      'Mapping k-bit datawords to n-bit codewords, Hamming distance, and bounds for detection and correction.',
    notes: [
      'In block coding, the message is split into k-bit blocks called datawords. An encoder maps each dataword into a longer n-bit codeword by adding r = n - k redundant bits. Because 2^n exceeds 2^k, most n-bit patterns are invalid codewords; if noise turns a valid codeword into an invalid pattern, the receiver detects an error.',
      'The Hamming distance d(x, y) between two equal-length words is the number of bit positions where they differ, found by counting 1s in x XOR y. The minimum Hamming distance d_min of a code is the smallest distance between any two valid codewords in the codebook.',
      'Minimum Hamming distance directly sets capability: to guarantee detection of up to s bit errors, a code needs d_min >= s + 1. To guarantee correction of up to t bit errors, it needs d_min >= 2t + 1. A simple even-parity code has d_min = 2, detecting any odd number of bit errors.',
    ],
    visual: {
      kind: 'table',
      caption: 'Minimum Hamming distance requirements',
      headers: ['Goal', 'Required d_min', 'Example (d_min = 3)'],
      rows: [
        ['Detect up to s errors', 's + 1', 'Detects up to 2 errors'],
        ['Correct up to t errors', '2t + 1', 'Corrects 1 error'],
      ],
    },
    realWorldNote:
      'ECC server memory (SECDED) uses Hamming-style block codes with d_min = 4 so hardware can automatically correct any single-bit memory flip and detect any double-bit corruption.',
    questions: [
      {
        id: 'm2-bc-q1',
        type: 'numeric',
        prompt: 'What is the Hamming distance between 10110 and 11010?',
        expected: 2,
        tolerance: 0,
        unit: 'bits',
        explanation: '10110 XOR 11010 = 01100, which has two 1-bits, so the Hamming distance is 2.',
      },
      {
        id: 'm2-bc-q2',
        type: 'numeric',
        prompt:
          'What minimum Hamming distance d_min is required to guarantee correction of 2-bit errors?',
        expected: 5,
        tolerance: 0,
        explanation: 'To correct up to t errors, d_min must be at least 2t + 1 = 2(2) + 1 = 5.',
      },
    ],
  },
  {
    id: 'm2-cyclic-codes',
    moduleId: 'mod-2',
    order: 3,
    title: 'Cyclic codes',
    simulationId: 'sim-05',
    simulationStatus: 'included',
    summary:
      'Binary polynomial division (CRC), appending remainders, and why cyclic redundancy checks catch burst errors.',
    notes: [
      'Cyclic codes are linear block codes with an extra property: rotating any valid codeword by one bit produces another valid codeword. Cyclic Redundancy Check (CRC) is the most widely used cyclic code in networking because it is fast to compute in hardware shift registers and excels at catching burst errors.',
      'To build an n-bit CRC codeword from a k-bit dataword and an (r + 1)-bit generator divisor, the sender appends r zero bits to the dataword and performs modulo-2 (XOR) binary division by the divisor. The r-bit remainder replaces the appended zeros to form the transmitted codeword.',
      'At the receiver, the arrived codeword is divided by the exact same generator divisor using modulo-2 XOR subtraction. If the resulting remainder (syndrome) is all zeros, the frame is accepted; any non-zero remainder signals corruption.',
    ],
    visual: {
      kind: 'diagram',
      caption: 'CRC sender and receiver flow',
      steps: [
        'Append r zero bits to k-bit dataword',
        'Divide by (r + 1)-bit generator using XOR',
        'Replace r zeros with r-bit remainder -> transmit',
        'Receiver divides arrived bits by same generator',
        'Zero syndrome -> accept; non-zero -> error detected',
      ],
    },
    realWorldNote:
      'Standard Ethernet frames append a 4-byte Frame Check Sequence computed with CRC-32; network interface cards check it in silicon at line rate before passing packets to the OS.',
    questions: [
      {
        id: 'm2-crc-q1',
        type: 'numeric',
        prompt:
          'If a CRC generator polynomial has 4 bits (degree 3), how many zero bits are appended to the dataword before division?',
        expected: 3,
        tolerance: 0,
        unit: 'bits',
        explanation:
          'An (r + 1)-bit generator produces an r-bit remainder, so r = 4 - 1 = 3 zero bits are appended.',
      },
      {
        id: 'm2-crc-q2',
        type: 'mcq',
        prompt:
          'Which arithmetic operation replaces subtraction during modulo-2 binary CRC division?',
        options: ['Two-complement addition', 'Bitwise XOR', 'Bitwise AND', 'Bitwise OR'],
        correctIndex: 1,
        explanation:
          'Modulo-2 arithmetic has no borrows or carries, so both addition and subtraction are bitwise XOR.',
      },
    ],
  },
  {
    id: 'm2-framing',
    moduleId: 'mod-2',
    order: 4,
    title: 'Framing',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'How the data link layer marks frame boundaries using character stuffing and bit stuffing.',
    notes: [
      'The physical layer delivers a continuous stream of raw bits, so the data link layer must group those bits into distinct frames with clear start and end boundaries. Fixed-size framing avoids delimiters but wastes space on short payloads; variable-size framing requires an explicit boundary mechanism.',
      'In character-oriented (byte-oriented) framing, special flag bytes mark the start and end of a frame. If that flag byte naturally appears inside user data, the sender inserts an escape byte (ESC) right before it—a technique called byte stuffing or character stuffing. If ESC itself appears in data, another ESC is stuffed before it.',
      'In bit-oriented framing, frames are delimited by a special bit pattern such as 01111110. To prevent user data from mimicking the flag, bit stuffing inserts a 0 bit whenever five consecutive 1 bits appear in the payload; the receiver removes that stuffed 0 after five 1s.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm2-fr-q1',
        type: 'mcq',
        prompt:
          'In bit stuffing with flag 01111110, what does the sender insert after five consecutive 1 bits in the payload?',
        options: ['Another 1 bit', 'A 0 bit', 'An ESC byte', 'A parity bit'],
        correctIndex: 1,
        explanation:
          'Inserting a 0 after five consecutive 1s guarantees six consecutive 1s never appear inside payload data.',
      },
      {
        id: 'm2-fr-q2',
        type: 'mcq',
        prompt: 'Why is byte stuffing needed in character-oriented framing?',
        options: [
          'To encrypt payload characters',
          'To prevent payload bytes that match the flag from ending the frame early',
          'To compress repeated spaces',
          'To align frames to 64-byte boundaries',
        ],
        correctIndex: 1,
        explanation:
          'Escaping flag and escape bytes inside the payload ensures the receiver only treats unescaped flags as frame delimiters.',
      },
    ],
  },
  {
    id: 'm2-flow-control',
    moduleId: 'mod-2',
    order: 5,
    title: 'Flow control',
    simulationId: 'sim-07',
    simulationStatus: 'included',
    summary:
      'Preventing a fast sender from overwhelming a slow receiver using Stop-and-Wait and sliding window pacing.',
    notes: [
      'Flow control regulates how much data a sender can transmit before receiving an acknowledgment from the receiver. Without flow control, a fast sender can overflow the receiver input buffer, forcing the receiver to drop valid frames.',
      'The simplest mechanism is Stop-and-Wait: the sender transmits one frame and pauses until an acknowledgment (ACK) arrives. While easy to implement, Stop-and-Wait leaves the link mostly idle when propagation delay is large compared to frame transmission time.',
      'Sliding window flow control solves this by letting the sender transmit up to W frames (the window size) before needing an ACK. As ACKs arrive for the oldest frames, the window slides forward, keeping the link pipeline full.',
    ],
    visual: {
      kind: 'table',
      caption: 'Stop-and-Wait vs Sliding Window flow control',
      headers: ['Mechanism', 'Unacknowledged frames allowed', 'Link utilization on long links'],
      rows: [
        ['Stop-and-Wait', '1', 'Low (waits 1 RTT per frame)'],
        ['Sliding window', 'Up to W', 'High when W covers bandwidth-delay product'],
      ],
    },
    realWorldNote:
      'Sliding windows appear at both the link layer (in wireless and serial protocols) and the transport layer, where TCP advertises a receive window to pace the sender.',
    questions: [
      {
        id: 'm2-fc-q1',
        type: 'mcq',
        prompt: 'What problem does flow control directly solve?',
        options: [
          'Bit corruption caused by thermal noise',
          'A fast sender overflowing a slower receiver buffer',
          'Choosing the shortest path across routers',
          'Converting domain names to IP addresses',
        ],
        correctIndex: 1,
        explanation:
          'Flow control matches the sender transmission rate to the receiver buffer capacity.',
      },
      {
        id: 'm2-fc-q2',
        type: 'numeric',
        prompt:
          'In Stop-and-Wait flow control, what is the maximum number of unacknowledged frames in flight at once?',
        expected: 1,
        tolerance: 0,
        unit: 'frame',
        explanation:
          'Stop-and-Wait requires an ACK for the current frame before sending the next one, so the window size is 1.',
      },
    ],
  },
  {
    id: 'm2-error-control',
    moduleId: 'mod-2',
    order: 6,
    title: 'Error control',
    simulationId: 'sim-07',
    simulationStatus: 'included',
    summary:
      'Automatic Repeat Request (ARQ) recovery—Stop-and-Wait ARQ, Go-Back-N, and Selective Repeat.',
    notes: [
      'Error control at the data link layer combines error detection with Automatic Repeat Request (ARQ) so lost or corrupted frames are retransmitted. Senders attach sequence numbers to frames and start a timer; if an ACK does not return before timeout, the frame is resent.',
      'In Stop-and-Wait ARQ, one frame is sent at a time with alternating 0 and 1 sequence numbers to distinguish fresh frames from duplicate retransmissions. In Go-Back-N ARQ, the sender can have multiple frames in flight, but if one frame is lost, the receiver discards out-of-order arrivals and the sender retransmits from the lost frame onward.',
      'Selective Repeat ARQ improves efficiency on lossy links by allowing the receiver to buffer out-of-order frames and only request retransmission of the specific missing or corrupted frames.',
    ],
    visual: {
      kind: 'table',
      caption: 'Comparison of ARQ protocols',
      headers: [
        'ARQ Protocol',
        'Sender window',
        'Receiver buffers out-of-order?',
        'On single frame loss',
      ],
      rows: [
        ['Stop-and-Wait ARQ', '1', 'No', 'Resend that 1 frame'],
        ['Go-Back-N ARQ', 'N (up to 2^m - 1)', 'No', 'Resend lost frame and all after it'],
        ['Selective Repeat ARQ', 'Up to 2^(m - 1)', 'Yes', 'Resend only the lost frame'],
      ],
    },
    realWorldNote:
      'Modern Wi-Fi (802.11) uses link-layer block acknowledgments and selective retransmission because wireless channels lose frames far more often than wired Ethernet.',
    questions: [
      {
        id: 'm2-ec-q1',
        type: 'mcq',
        prompt:
          'Which ARQ protocol buffers valid out-of-order frames at the receiver so only the missing frame is retransmitted?',
        options: ['Stop-and-Wait ARQ', 'Go-Back-N ARQ', 'Selective Repeat ARQ', 'Pure ALOHA'],
        correctIndex: 2,
        explanation:
          'Selective Repeat keeps a receiver window to store out-of-order frames and avoid resending intact frames.',
      },
      {
        id: 'm2-ec-q2',
        type: 'numeric',
        prompt:
          'With 3-bit sequence numbers (m = 3), what is the maximum sender window size in Go-Back-N ARQ?',
        expected: 7,
        tolerance: 0,
        explanation:
          'Go-Back-N allows a maximum window of 2^m - 1 = 2^3 - 1 = 7 to avoid sequence-number wraparound ambiguity.',
      },
    ],
  },
  {
    id: 'm2-connectionless-vs-oriented',
    moduleId: 'mod-2',
    order: 7,
    title: 'Connectionless and connection-oriented communication',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'How protocols choose between lightweight best-effort delivery and stateful connection setup with ordered reliability.',
    notes: [
      'A communication service can be connectionless or connection-oriented. In a connectionless service, each frame or packet is sent independently without prior negotiation with the receiver. There is no handshake overhead, making it fast for short queries or low-overhead links like standard Ethernet.',
      'In a connection-oriented service, the two endpoints first establish a logical connection, exchange data with sequence tracking and optional flow or error control, and then tear down the connection when finished.',
      'Connectionless services are simpler and scale easily because intermediate nodes keep no per-flow state, whereas connection-oriented services provide ordered delivery and recovery at the cost of setup latency and state memory.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm2-co-q1',
        type: 'mcq',
        prompt: 'Which service model sends each data unit independently without a setup handshake?',
        options: ['Connection-oriented', 'Connectionless', 'Circuit-switched', 'Virtual-circuit'],
        correctIndex: 1,
        explanation:
          'Connectionless protocols transmit frames or datagrams immediately without establishing session state first.',
      },
      {
        id: 'm2-co-q2',
        type: 'mcq',
        prompt:
          'What is the main trade-off of a connection-oriented service compared to connectionless?',
        options: [
          'It cannot carry binary data',
          'It adds setup/teardown overhead and state tracking in exchange for ordered, managed delivery',
          'It eliminates physical attenuation',
          'It never uses sequence numbers',
        ],
        correctIndex: 1,
        explanation:
          'Connection-oriented protocols invest handshake time and state memory to support ordering and reliability.',
      },
    ],
  },
  {
    id: 'm2-hdlc',
    moduleId: 'mod-2',
    order: 8,
    title: 'Data link layer protocols and HDLC',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'High-Level Data Link Control (HDLC) frame structure and its I-frame, S-frame, and U-frame types.',
    notes: [
      'High-Level Data Link Control (HDLC) is a classic bit-oriented data link protocol supporting both point-to-point and multipoint links. HDLC uses bit stuffing around the 01111110 flag byte to keep frame boundaries unambiguous.',
      'Every HDLC frame shares a clean layout: Flag, Address, Control, optional Information payload, Frame Check Sequence (FCS), and closing Flag. The Control field determines how the frame is interpreted.',
      'HDLC defines three frame classes: Information (I) frames carry user data and piggybacked acknowledgments; Supervisory (S) frames handle flow and error control (such as Receive Ready or Reject); and Unnumbered (U) frames manage link setup, mode configuration, and disconnection.',
    ],
    visual: {
      kind: 'table',
      caption: 'HDLC frame types',
      headers: ['Frame type', 'Primary role', 'Carries user payload?'],
      rows: [
        ['I-frame (Information)', 'User data + piggybacked ACK', 'Yes'],
        ['S-frame (Supervisory)', 'Flow and error control (RR, RNR, REJ)', 'No'],
        ['U-frame (Unnumbered)', 'Link setup, mode control, disconnect', 'Control only'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm2-hdlc-q1',
        type: 'mcq',
        prompt:
          'Which HDLC frame type carries user data along with piggybacked sequence acknowledgments?',
        options: ['S-frame', 'U-frame', 'I-frame', 'Flag-frame'],
        correctIndex: 2,
        explanation:
          'Information (I) frames transport upper-layer user data and control sequence numbers.',
      },
      {
        id: 'm2-hdlc-q2',
        type: 'mcq',
        prompt: 'Which HDLC frame type is used to establish or disconnect a link?',
        options: ['I-frame', 'S-frame', 'U-frame', 'CRC-frame'],
        correctIndex: 2,
        explanation: 'Unnumbered (U) frames handle session management and link control.',
      },
    ],
  },
  {
    id: 'm2-random-access',
    moduleId: 'mod-2',
    order: 9,
    title: 'Random access',
    simulationId: null,
    simulationStatus: 'later',
    summary: 'Contention-based MAC protocols—ALOHA, Slotted ALOHA, CSMA, CSMA/CD, and CSMA/CA.',
    notes: [
      'When multiple stations share a broadcast medium, a Medium Access Control (MAC) protocol decides who transmits next. In random access (contention) protocols, no station controls the channel; any station with data can attempt to send, risking collisions if two overlap.',
      'Pure ALOHA transmits immediately and waits for an ACK, backing off randomly on collision; Slotted ALOHA restricts starts to discrete time slots, cutting the vulnerable period in half and doubling peak throughput. Carrier Sense Multiple Access (CSMA) improves on ALOHA by listening to the channel before sending.',
      'Wired Ethernet uses CSMA with Collision Detection (CSMA/CD) to abort immediately when a collision is sensed and run binary exponential backoff. Wireless LANs (Wi-Fi) use CSMA with Collision Avoidance (CSMA/CA) plus ACKs because radios cannot easily hear collisions while transmitting.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm2-ra-q1',
        type: 'mcq',
        prompt: 'Why does Wi-Fi use CSMA/CA instead of CSMA/CD?',
        options: [
          'Wireless frames have no headers',
          'Wireless transceivers cannot reliably detect collisions while transmitting and face hidden-node issues',
          'CSMA/CA requires zero acknowledgments',
          'Wi-Fi uses coaxial cable',
        ],
        correctIndex: 1,
        explanation:
          'A wireless radio drowns out incoming signals while transmitting, so it avoids collisions using backoff and ACKs.',
      },
      {
        id: 'm2-ra-q2',
        type: 'mcq',
        prompt: 'How does Slotted ALOHA reduce collisions compared to Pure ALOHA?',
        options: [
          'By passing a physical token',
          'By allowing transmissions only at the start of synchronized time slots',
          'By using fibre-optic splitters',
          'By eliminating acknowledgments',
        ],
        correctIndex: 1,
        explanation:
          'Synchronizing starts to slot boundaries halves the vulnerable collision window from 2T to T.',
      },
    ],
  },
  {
    id: 'm2-controlled-access',
    moduleId: 'mod-2',
    order: 10,
    title: 'Controlled access',
    simulationId: null,
    simulationStatus: 'later',
    summary: 'Collision-free channel sharing via reservation, polling, and token passing.',
    notes: [
      'Controlled access protocols eliminate collisions altogether by coordinating stations so only one station has permission to transmit at any moment. Stations consult one another—or a central controller—before sending.',
      'In reservation, time is divided into intervals; each interval begins with a reservation minislot frame where stations claim upcoming data slots. In polling, a primary station asks secondary stations in turn whether they have data to send (poll) or tells them to receive (select).',
      'In token passing, stations are arranged in a logical ring and a special control frame called a token circulates around the ring. Only the station currently holding the token may transmit frames; when done, it passes the token to its successor.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm2-ca-q1',
        type: 'mcq',
        prompt:
          'Which controlled access method circulates a special permission frame around a logical ring?',
        options: ['Polling', 'Reservation', 'Token passing', 'Pure ALOHA'],
        correctIndex: 2,
        explanation:
          'Token passing grants transmit permission exclusively to the station holding the circulating token.',
      },
      {
        id: 'm2-ca-q2',
        type: 'mcq',
        prompt:
          'What is the primary advantage of controlled access over random access under heavy load?',
        options: [
          'It prevents collisions and provides bounded access delay',
          'It requires no control messages',
          'It doubles the speed of light in copper',
          'It removes the need for MAC addresses',
        ],
        correctIndex: 0,
        explanation:
          'Coordinated turn-taking prevents wasted bandwidth from collisions when many stations are active.',
      },
    ],
  },
  {
    id: 'm2-checksum',
    moduleId: 'mod-2',
    order: 11,
    title: 'Checksum',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Ones-complement addition used in the Internet checksum to verify headers and payloads.',
    notes: [
      'A checksum is a lightweight error-detection technique used across the TCP/IP suite (IPv4 header, UDP, and TCP). Unlike CRC, which uses polynomial division in hardware, the Internet checksum uses simple ones-complement addition that software CPUs compute quickly.',
      'At the sender, the data is divided into fixed-size k-bit segments (typically 16-bit words). All segments are summed using ones-complement arithmetic, where any carry out of the most significant bit wraps around and is added back to the least significant bit. The sender then takes the bitwise complement (inverts all bits) of the sum to produce the checksum.',
      'At the receiver, all arrived segments including the checksum are summed with the same ones-complement wraparound. If no detectable error occurred, the final sum is all 1s, whose complement is 0.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm2-cs-q1',
        type: 'mcq',
        prompt:
          'In ones-complement checksum calculation, what happens to a carry bit generated out of the most significant bit?',
        options: [
          'It is discarded immediately',
          'It wraps around and is added to the least significant bit',
          'It triggers a CRC retransmission',
          'It flips the sign of the first word',
        ],
        correctIndex: 1,
        explanation:
          'End-around carry adds the overflow bit back into the least significant position.',
      },
      {
        id: 'm2-cs-q2',
        type: 'mcq',
        prompt:
          'After summing all words including the transmitted checksum at the receiver, what result indicates no error was detected?',
        options: [
          'All zeros before complementing',
          'All ones (complement is 0)',
          'Alternating 1010',
          'Any odd number',
        ],
        correctIndex: 1,
        explanation:
          'Adding a value to its bitwise complement yields all 1s, whose ones-complement is 0.',
      },
    ],
  },
  {
    id: 'm2-ppp',
    moduleId: 'mod-2',
    order: 12,
    title: 'Point-to-Point Protocol',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'PPP frame format, link control (LCP), authentication, and network control (NCP) phases.',
    notes: [
      'Point-to-Point Protocol (PPP) is a byte-oriented data link protocol designed for direct links between two nodes, such as serial lines, dial-up, or PPPoE broadband tunnels. PPP frames use a 0x7E flag byte with byte stuffing and a Protocol field that identifies the encapsulated payload.',
      'Unlike simple framing protocols, PPP manages the full lifecycle of a link through explicit phases. A link starts Dead, moves to Establish using the Link Control Protocol (LCP) to negotiate options like maximum frame size, and optionally enters Authenticate using PAP or CHAP.',
      'Once authenticated, PPP enters the Network phase where Network Control Protocols (NCPs, such as IPCP) assign IP addresses and configure Layer 3 parameters before user packets flow.',
    ],
    visual: {
      kind: 'diagram',
      caption: 'PPP link lifecycle phases',
      steps: [
        'Dead (no physical carrier)',
        'Establish (LCP negotiates link options)',
        'Authenticate (optional PAP / CHAP)',
        'Network (NCP configures IP parameters)',
        'Open (user data transfer) -> Terminate',
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm2-ppp-q1',
        type: 'mcq',
        prompt:
          'Which PPP sub-protocol negotiates link options such as maximum frame size during link setup?',
        options: ['NCP', 'LCP', 'ARP', 'OSPF'],
        correctIndex: 1,
        explanation:
          'The Link Control Protocol (LCP) establishes, configures, and tests the data-link connection.',
      },
      {
        id: 'm2-ppp-q2',
        type: 'mcq',
        prompt: 'What is the role of NCP in PPP?',
        options: [
          'To stuff 0 bits after five 1s',
          'To configure network-layer parameters such as IP addresses',
          'To compute CRC-32',
          'To detect physical collisions',
        ],
        correctIndex: 1,
        explanation:
          'Network Control Protocols configure specific Layer 3 protocols (such as IPv4) over the established PPP link.',
      },
    ],
  },
];
