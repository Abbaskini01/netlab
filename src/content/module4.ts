import type { TopicLesson } from './schema';

export const MODULE_4_TOPICS: readonly TopicLesson[] = [
  {
    id: 'm4-transport-intro',
    moduleId: 'mod-4',
    order: 1,
    title: 'Introduction and transport layer protocols',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Process-to-process delivery using port multiplexing/demultiplexing and the role of sockets.',
    notes: [
      'While the network layer moves packets between hosts, the transport layer provides logical communication between application processes running on those hosts. Because one host can run a browser, an email client, and a terminal simultaneously, the transport layer uses 16-bit port numbers (0–65535) to separate streams.',
      'Multiplexing at the sender gathers data chunks from multiple application sockets, attaches transport headers with source and destination ports, and passes segments to IP. Demultiplexing at the receiver inspects those port numbers to deliver each segment to the matching socket.',
      'TCP/IP offers two main transport protocols: UDP (lightweight, connectionless, unreliable) and TCP (connection-oriented, reliable, byte-stream with flow and congestion control).',
    ],
    visual: {
      kind: 'table',
      caption: 'Transport layer port number ranges',
      headers: ['Range', 'Category', 'Use'],
      rows: [
        ['0 – 1023', 'Well-known ports', 'Standard services (HTTP, DNS, SSH)'],
        ['1024 – 49151', 'Registered ports', 'Vendor applications and databases'],
        ['49152 – 65535', 'Dynamic / ephemeral ports', 'Short-lived client sockets'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm4-ti-q1',
        type: 'mcq',
        prompt: 'What is transport-layer demultiplexing?',
        options: [
          'Combining multiple IP addresses into one MAC address',
          'Using port numbers in arriving segments to deliver data to the correct application socket',
          'Splitting an IPv4 packet across two links',
          'Compressing HTTP headers',
        ],
        correctIndex: 1,
        explanation:
          'Demultiplexing routes incoming transport segments to the right process socket via port numbers.',
      },
      {
        id: 'm4-ti-q2',
        type: 'numeric',
        prompt: 'How many bits wide is a TCP or UDP port number?',
        expected: 16,
        tolerance: 0,
        unit: 'bits',
        explanation: 'Port numbers are 16-bit unsigned integers ranging from 0 to 65535.',
      },
    ],
  },
  {
    id: 'm4-udp',
    moduleId: 'mod-4',
    order: 2,
    title: 'UDP',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'User Datagram Protocol—minimal 8-byte header, connectionless datagrams, checksum, and low-latency use cases.',
    notes: [
      'User Datagram Protocol (UDP) is a minimal, connectionless transport protocol that adds little more than port multiplexing and an optional checksum on top of IP. Every UDP datagram is independent: there is no handshake before sending, no sequence numbering, and no automatic retransmission.',
      'A UDP header is fixed at just 8 bytes consisting of four 16-bit fields: Source Port, Destination Port, Length (header plus payload), and Checksum. Because UDP keeps no connection state and never pauses for acknowledgments or congestion-window slowdowns, it avoids handshake latency.',
      'Applications choose UDP when timeliness matters more than perfect delivery or when the app manages reliability itself—examples include DNS queries, live voice/video streaming, online gaming, and QUIC.',
    ],
    visual: {
      kind: 'table',
      caption: 'UDP 8-byte header fields',
      headers: ['Field', 'Size', 'Purpose'],
      rows: [
        ['Source Port', '16 bits', 'Identifies sending process (optional 0)'],
        ['Destination Port', '16 bits', 'Identifies target process on receiver'],
        ['Length', '16 bits', 'Total length of UDP header + data in bytes'],
        ['Checksum', '16 bits', 'Detects errors over pseudo-header, header, and data'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm4-udp-q1',
        type: 'numeric',
        prompt: 'What is the fixed size of a UDP header in bytes?',
        expected: 8,
        tolerance: 0,
        unit: 'bytes',
        explanation: 'The UDP header contains four 16-bit fields, totaling 8 bytes.',
      },
      {
        id: 'm4-udp-q2',
        type: 'mcq',
        prompt: 'Why do real-time voice and DNS lookups often prefer UDP over TCP?',
        options: [
          'UDP guarantees in-order delivery',
          'UDP avoids connection-setup handshake delay and retransmission stalls',
          'UDP has a 40-byte header for extra metadata',
          'UDP bypasses IP routing',
        ],
        correctIndex: 1,
        explanation:
          'UDP sends datagrams immediately with minimal overhead and no head-of-line blocking.',
      },
    ],
  },
  {
    id: 'm4-tcp-services',
    moduleId: 'mod-4',
    order: 3,
    title: 'TCP services and features',
    simulationId: 'sim-18',
    simulationStatus: 'included',
    summary:
      'Byte-stream abstraction, full-duplex reliable delivery, sequence numbering, and cumulative acknowledgments.',
    notes: [
      'Transmission Control Protocol (TCP) provides a reliable, connection-oriented, full-duplex byte-stream service between two processes. Unlike UDP, which preserves message boundaries, TCP treats application output as an unstructured stream of bytes and packages them into segments sized to fit the path.',
      'Every byte in the stream is assigned a 32-bit sequence number starting from a chosen Initial Sequence Number (ISN). When the receiver sends an acknowledgment number, it uses cumulative acknowledgment—naming the next byte sequence number it expects to receive.',
      'TCP sockets are identified by a four-tuple: (source IP, source port, destination IP, destination port). Full-duplex operation lets both endpoints send data and piggyback acknowledgments in both directions simultaneously.',
    ],
    visual: null,
    realWorldNote:
      'Web browsers (HTTP/1.1 and HTTP/2), SSH terminals, and file transfers rely on TCP so applications can write arbitrary byte streams without manually handling packet loss or reordering.',
    questions: [
      {
        id: 'm4-tcps-q1',
        type: 'mcq',
        prompt: 'What does TCP sequence numbering actually count?',
        options: [
          'Individual Ethernet frames',
          'Bytes in the transmitted data stream',
          'Router hops traversed',
          'Application open/close calls',
        ],
        correctIndex: 1,
        explanation:
          'TCP numbers each byte in the stream so the segment sequence number equals the stream offset of its first payload byte.',
      },
      {
        id: 'm4-tcps-q2',
        type: 'mcq',
        prompt:
          'In TCP, if a receiver has successfully received bytes 0 through 999, what acknowledgment number does it send?',
        options: ['999', '1000', '0', '1001'],
        correctIndex: 1,
        explanation:
          'TCP uses cumulative ACKs indicating the next expected byte number, which is 1000.',
      },
    ],
  },
  {
    id: 'm4-tcp-segments',
    moduleId: 'mod-4',
    order: 4,
    title: 'TCP segments',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Anatomy of the 20-byte base TCP header: ports, sequence/ACK numbers, flags (SYN, ACK, FIN, RST), and window.',
    notes: [
      'TCP encapsulates chunks of the byte stream into segments. Without options, the TCP header is 20 bytes long; a 4-bit Data Offset field counts 32-bit words so receivers know where options end and application payload begins.',
      'Core fields include Source Port and Destination Port (16 bits each), Sequence Number and Acknowledgment Number (32 bits each), Window Size (16 bits for flow control), Checksum (16 bits), and Urgent Pointer.',
      'Six classic control flags govern connection state: SYN (synchronize sequence numbers during setup), ACK (acknowledgment field is valid), FIN (sender has finished sending data), RST (abort connection immediately), PSH (push data to application promptly), and URG (urgent data).',
    ],
    visual: {
      kind: 'table',
      caption: 'Key TCP control flags',
      headers: ['Flag', 'Meaning', 'When set'],
      rows: [
        ['SYN', 'Synchronize sequence numbers', 'Connection establishment'],
        ['ACK', 'Acknowledgment number is valid', 'All packets after initial SYN'],
        ['FIN', 'No more data from sender', 'Graceful connection close'],
        ['RST', 'Reset connection', 'Abrupt abort / refused port'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm4-tcpg-q1',
        type: 'numeric',
        prompt: 'What is the minimum length of a TCP header in bytes when no options are included?',
        expected: 20,
        tolerance: 0,
        unit: 'bytes',
        explanation: 'The mandatory TCP header is five 32-bit words, or 20 bytes.',
      },
      {
        id: 'm4-tcpg-q2',
        type: 'mcq',
        prompt: 'Which TCP flag signals an abrupt connection abort rather than a graceful close?',
        options: ['FIN', 'PSH', 'RST', 'SYN'],
        correctIndex: 2,
        explanation:
          'RST immediately tears down a connection without waiting for pending acknowledgments.',
      },
    ],
  },
  {
    id: 'm4-tcp-connections',
    moduleId: 'mod-4',
    order: 5,
    title: 'TCP connections',
    simulationId: 'sim-18',
    simulationStatus: 'included',
    summary:
      'Three-way handshake setup, four-way graceful teardown, and key TCP connection states.',
    notes: [
      'Before exchanging application bytes, TCP endpoints establish state using a three-way handshake. First, the client sends a SYN segment carrying its Initial Sequence Number (ISN_c). Second, the server replies with SYN+ACK, acknowledging ISN_c + 1 and choosing its own ISN_s. Third, the client sends an ACK for ISN_s + 1, moving both sides to ESTABLISHED.',
      'Because TCP is full-duplex, each direction closes independently in a four-way teardown. One side sends FIN to close its transmit stream and receives an ACK; the other side later sends its own FIN and receives a final ACK.',
      'After sending the last ACK, the active closer enters TIME_WAIT briefly so any delayed duplicate segments from the old connection expire before the port tuple is reused.',
    ],
    visual: {
      kind: 'diagram',
      caption: 'TCP three-way handshake and four-way close',
      steps: [
        'Client -> Server: SYN (seq = c)',
        'Server -> Client: SYN + ACK (seq = s, ack = c + 1)',
        'Client -> Server: ACK (ack = s + 1) -> ESTABLISHED',
        'Active close: FIN -> ACK -> FIN -> ACK (TIME_WAIT)',
      ],
    },
    realWorldNote:
      'High-traffic web servers tune TIME_WAIT reuse carefully because thousands of short-lived HTTP connections closing per second can otherwise exhaust ephemeral ports.',
    questions: [
      {
        id: 'm4-tcpc-q1',
        type: 'mcq',
        prompt: 'In a TCP three-way handshake, what is the sequence of control flags exchanged?',
        options: [
          'SYN -> ACK -> FIN',
          'SYN -> SYN+ACK -> ACK',
          'FIN -> FIN+ACK -> ACK',
          'SYN -> RST -> ACK',
        ],
        correctIndex: 1,
        explanation:
          'The client sends SYN, the server responds with SYN+ACK, and the client completes setup with ACK.',
      },
      {
        id: 'm4-tcpc-q2',
        type: 'mcq',
        prompt:
          'Why does the endpoint initiating a TCP close briefly remain in TIME_WAIT after sending its final ACK?',
        options: [
          'To let the server send more application data',
          'To ensure the final ACK can be retransmitted if lost and delayed packets expire',
          'To recompute the IPv4 header checksum',
          'To renegotiate port numbers',
        ],
        correctIndex: 1,
        explanation:
          'TIME_WAIT prevents old delayed segments from being misinterpreted by a new connection on the same ports.',
      },
    ],
  },
  {
    id: 'm4-tcp-flow-control',
    moduleId: 'mod-4',
    order: 6,
    title: 'TCP flow control',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Receiver-advertised sliding window (rwnd), buffer management, and zero-window probing.',
    notes: [
      'TCP flow control protects the receiving application from buffer overflow when the sender transmits faster than the receiver reads from its socket buffer. Every TCP segment carries a 16-bit Window Size field advertising the receiver free buffer space, called the receive window (rwnd).',
      'The sender ensures that the amount of unacknowledged data in flight (LastByteSent - LastByteAcked) never exceeds rwnd. As the receiving application drains its buffer, rwnd grows and the sender window slides forward.',
      'If the receiver buffer fills completely, it advertises rwnd = 0, pausing the sender. To avoid deadlock if a later window-update ACK is lost, the sender periodically transmits small zero-window probe segments until a non-zero window is advertised.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm4-tflow-q1',
        type: 'mcq',
        prompt:
          'Which TCP header field tells the sender how many bytes of free buffer space the receiver currently has?',
        options: ['Data Offset', 'Window Size (rwnd)', 'Urgent Pointer', 'Sequence Number'],
        correctIndex: 1,
        explanation:
          'The receiver advertises its available buffer capacity in the Window Size field.',
      },
      {
        id: 'm4-tflow-q2',
        type: 'mcq',
        prompt:
          'How does TCP recover if a receiver advertises rwnd = 0 and a subsequent window-opening ACK is lost?',
        options: [
          'The sender closes the connection immediately',
          'The sender sends periodic zero-window probe segments to query the current window',
          'The router increases rwnd automatically',
          'TCP switches to UDP',
        ],
        correctIndex: 1,
        explanation:
          'A persist timer triggers zero-window probes so the sender learns when buffer space opens up.',
      },
    ],
  },
  {
    id: 'm4-tcp-error-control',
    moduleId: 'mod-4',
    order: 7,
    title: 'TCP error control',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Checksum verification, adaptive retransmission timeouts (RTO), and fast retransmit on three duplicate ACKs.',
    notes: [
      'TCP error control detects and recovers from corrupted, lost, out-of-order, and duplicate segments. Every segment carries a 16-bit checksum covering a pseudo-header, the TCP header, and payload; corrupted segments are silently discarded.',
      'For each sent segment, TCP maintains a Retransmission Timeout (RTO) based on smoothed Round-Trip Time (RTT) estimates and RTT variance. If an ACK does not arrive before RTO expires, TCP retransmits the oldest unacknowledged segment.',
      'Waiting for a full timeout can be slow, so TCP also uses Fast Retransmit: when out-of-order segments arrive, the receiver repeats the cumulative ACK for the missing byte. Receiving three duplicate ACKs (four identical ACKs total) signals packet loss and triggers immediate retransmission before RTO expires.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm4-tec-q1',
        type: 'numeric',
        prompt:
          'How many duplicate ACKs trigger TCP Fast Retransmit before the retransmission timer expires?',
        expected: 3,
        tolerance: 0,
        unit: 'duplicate ACKs',
        explanation:
          'Three duplicate ACKs for the same sequence number strongly indicate a lost segment and trigger Fast Retransmit.',
      },
      {
        id: 'm4-tec-q2',
        type: 'mcq',
        prompt:
          'Why does TCP compute its Retransmission Timeout (RTO) dynamically from measured RTT?',
        options: [
          'Path delays vary widely across networks, so a fixed timer would either stall too long or retransmit prematurely',
          'IPv4 requires RTO to equal TTL',
          'Dynamic RTO eliminates the need for sequence numbers',
          'To keep the UDP header at 8 bytes',
        ],
        correctIndex: 0,
        explanation:
          'Adapting RTO to smoothed RTT and its variance avoids spurious retransmissions on high-latency links and slow recovery on fast LANs.',
      },
    ],
  },
  {
    id: 'm4-tcp-congestion-control',
    moduleId: 'mod-4',
    order: 8,
    title: 'TCP congestion control',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Protecting network routers from overload using cwnd, slow start, congestion avoidance, and AIMD.',
    notes: [
      'Flow control protects the receiver, whereas congestion control protects intermediate routers and links from overload. TCP maintains a congestion window (cwnd) and limits unacknowledged bytes in flight to min(cwnd, rwnd).',
      'A new connection begins in Slow Start, setting cwnd small and doubling it every Round-Trip Time (exponential growth) until reaching the slow-start threshold (ssthresh). Above ssthresh, TCP enters Congestion Avoidance, increasing cwnd linearly by roughly one Maximum Segment Size (MSS) per RTT.',
      'This Additive Increase, Multiplicative Decrease (AIMD) probes available bandwidth gently and backs off sharply on loss: on a timeout, TCP resets cwnd to 1 MSS; on three duplicate ACKs, TCP Reno halves cwnd (Fast Recovery) instead of dropping all the way back to 1 MSS.',
    ],
    visual: {
      kind: 'table',
      caption: 'TCP congestion control phases',
      headers: ['Phase', 'cwnd growth per RTT', 'Trigger to leave'],
      rows: [
        ['Slow Start', 'Exponential (doubles each RTT)', 'cwnd >= ssthresh or loss'],
        ['Congestion Avoidance', 'Linear (+1 MSS per RTT)', 'Timeout or 3 duplicate ACKs'],
        ['Fast Recovery (Reno)', 'Halves cwnd on 3 dup ACKs', 'New ACK advances window'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm4-tcc-q1',
        type: 'mcq',
        prompt:
          'How is the maximum unacknowledged data in flight constrained when both flow control and congestion control are active?',
        options: ['cwnd + rwnd', 'max(cwnd, rwnd)', 'min(cwnd, rwnd)', 'cwnd - rwnd'],
        correctIndex: 2,
        explanation:
          'The sender must respect both the receiver buffer (rwnd) and network capacity (cwnd), taking the smaller limit.',
      },
      {
        id: 'm4-tcc-q2',
        type: 'mcq',
        prompt: 'During TCP Slow Start (without loss), how does cwnd grow each Round-Trip Time?',
        options: [
          'It stays constant',
          'It grows linearly by 1 MSS per RTT',
          'It doubles each RTT (exponential growth)',
          'It drops by half each RTT',
        ],
        correctIndex: 2,
        explanation:
          'Each ACK in Slow Start increases cwnd by 1 MSS, causing cwnd to double every RTT until ssthresh.',
      },
    ],
  },
];
