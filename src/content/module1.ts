import type { TopicLesson } from './schema';

export const MODULE_1_TOPICS: readonly TopicLesson[] = [
  {
    id: 'm1-data-communications',
    moduleId: 'mod-1',
    order: 1,
    title: 'Data communications',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'How messages travel between devices across a transmission medium in simplex, half-duplex, or full-duplex mode.',
    notes: [
      'Data communications is the exchange of digital or analog data between two or more devices over a transmission medium such as copper wire, optical fibre, or radio waves. Every communication system depends on five core components: a message, a sender, a receiver, a medium, and a shared protocol that defines timing and format.',
      'Links differ in how they use directionality. In simplex mode, data flows in only one direction, like a broadcast radio station or a keyboard sending keystrokes to a host. Half-duplex mode allows both stations to transmit, but only one at a time, much like a walkie-talkie channel.',
      'Full-duplex mode lets both sides send and receive simultaneously over separate physical paths or separated frequency or time channels. Modern switched Ethernet and telephone calls rely on full-duplex links to double effective throughput and avoid turn-taking delays.',
    ],
    visual: {
      kind: 'table',
      caption: 'Comparison of transmission modes',
      headers: ['Mode', 'Direction', 'Simultaneous TX/RX', 'Example'],
      rows: [
        ['Simplex', 'One-way only', 'No', 'Keyboard to computer'],
        ['Half-duplex', 'Both ways, alternating', 'No', 'Two-way radio'],
        ['Full-duplex', 'Both ways', 'Yes', 'Switched Ethernet'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm1-dc-q1',
        type: 'mcq',
        prompt:
          'Which transmission mode allows two devices to send and receive at the exact same time?',
        options: ['Simplex', 'Half-duplex', 'Full-duplex', 'Broadcast'],
        correctIndex: 2,
        explanation:
          'Full-duplex communication supports simultaneous bidirectional transfer without turn-taking.',
      },
      {
        id: 'm1-dc-q2',
        type: 'mcq',
        prompt:
          'Which of the following is NOT one of the five basic components of a data communication system?',
        options: ['Message', 'Protocol', 'Transmission medium', 'Compiler'],
        correctIndex: 3,
        explanation:
          'A data communication system consists of message, sender, receiver, medium, and protocol.',
      },
    ],
  },
  {
    id: 'm1-networks',
    moduleId: 'mod-1',
    order: 2,
    title: 'Networks',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Physical and logical topologies—mesh, star, bus, and ring—and how they trade cost for fault tolerance.',
    notes: [
      'A network is an interconnected set of devices capable of exchanging data. Engineers evaluate networks along three criteria: performance (transit time, response time, throughput), reliability (failure frequency and recovery time), and security (protecting data from unauthorized access).',
      'Physical topology describes how cables and nodes are arranged. In a full mesh of n devices, every node has a dedicated point-to-point link to every other node, giving high resilience at the cost of n(n - 1) / 2 links. A star topology connects each device to a central hub or switch, simplifying fault isolation and cabling.',
      'A bus topology shares a single backbone cable among all stations, while a ring topology connects each device to two neighbours in a closed loop. Because a broken backbone or ring link can disrupt multiple nodes, modern local networks overwhelmingly prefer star or hierarchical star topologies.',
    ],
    visual: {
      kind: 'table',
      caption: 'Physical topology trade-offs for n devices',
      headers: ['Topology', 'Links needed', 'Single-link failure impact', 'Typical wiring cost'],
      rows: [
        ['Full mesh', 'n(n - 1) / 2', 'Isolated to one pair', 'Highest'],
        ['Star', 'n', 'Affects one host (unless hub fails)', 'Moderate'],
        ['Bus', '1 backbone + n taps', 'Breaks segment if backbone cuts', 'Low'],
        ['Ring', 'n', 'Breaks loop unless dual ring', 'Moderate'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm1-net-q1',
        type: 'numeric',
        prompt: 'How many dedicated point-to-point links are needed for a full mesh of 5 devices?',
        expected: 10,
        tolerance: 0,
        unit: 'links',
        explanation: 'A full mesh of n nodes requires n(n - 1) / 2 links: 5 * 4 / 2 = 10.',
      },
      {
        id: 'm1-net-q2',
        type: 'mcq',
        prompt:
          'In a star topology, if one host cable is unplugged, how many other hosts lose connectivity?',
        options: [
          'All other hosts',
          'Half of the hosts',
          'None of the other hosts',
          'Only adjacent hosts',
        ],
        correctIndex: 2,
        explanation:
          'Each host has an independent link to the central switch or hub, so a single host cable fault is isolated.',
      },
    ],
  },
  {
    id: 'm1-network-types',
    moduleId: 'mod-1',
    order: 3,
    title: 'Network types (LAN, MAN, WAN)',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Comparing Local, Metropolitan, and Wide Area Networks by geographic reach, ownership, and switching.',
    notes: [
      'Networks are commonly grouped by geographic span and administrative ownership. A Local Area Network (LAN) serves a single room, building, or campus, usually owned and managed by one organization. LANs deliver high data rates and low propagation delay because distances stay within metres to a few kilometres.',
      'A Metropolitan Area Network (MAN) spans a city or large urban campus, linking multiple LANs via high-capacity fibre rings or leased carrier links. A Wide Area Network (WAN) covers countries or continents and interconnects LANs and MANs through service-provider routers and long-haul transmission links.',
      'Point-to-point WANs connect two sites directly over a leased line, whereas switched WANs route packets across a backbone of multiple intermediate switches. In practice, the Internet is an internetwork—a network of networks—tying private LANs together across provider WANs.',
    ],
    visual: {
      kind: 'table',
      caption: 'LAN, MAN, and WAN comparison',
      headers: ['Type', 'Typical span', 'Ownership', 'Typical delay'],
      rows: [
        ['LAN', 'Building or campus', 'Private organization', 'Sub-millisecond'],
        ['MAN', 'City or metro area', 'Carrier or consortium', 'Few milliseconds'],
        ['WAN', 'Country or global', 'Telecom providers', 'Tens of milliseconds'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm1-nt-q1',
        type: 'mcq',
        prompt:
          'Which network type typically interconnects offices across different cities or countries using carrier infrastructure?',
        options: ['LAN', 'PAN', 'WAN', 'Bus segment'],
        correctIndex: 2,
        explanation:
          'A Wide Area Network (WAN) spans large geographic regions and relies on telecom or carrier links.',
      },
      {
        id: 'm1-nt-q2',
        type: 'mcq',
        prompt: 'What is an internetwork?',
        options: [
          'A single LAN with more than 100 hosts',
          'Two or more distinct networks connected together by routers',
          'A wireless-only local network',
          'A backup power link between switches',
        ],
        correctIndex: 1,
        explanation:
          'An internetwork joins multiple independent networks into a larger unified communication system.',
      },
    ],
  },
  {
    id: 'm1-protocol-layering',
    moduleId: 'mod-1',
    order: 4,
    title: 'Protocol layering',
    simulationId: 'sim-01',
    simulationStatus: 'included',
    summary:
      'Why networks split communication into independent layers that encapsulate data on the way down and decapsulate on arrival.',
    notes: [
      'Complex network communication is broken into stacked layers so each layer solves one well-defined problem and exposes a clean service interface to the layer above it. Because interfaces stay stable, engineers can upgrade Wi-Fi hardware at the physical layer without rewriting web browsers at the application layer.',
      'On the sending host, each layer takes the payload from above and wraps it with its own header (and sometimes a trailer) in a process called encapsulation. An application message becomes a transport segment, then a network packet, then a link frame, and finally raw bits on the wire.',
      'On the receiving host, decapsulation reverses the process: each layer reads and strips its matching header, checks for errors or addresses, and passes the payload upward. Logical peer-to-peer communication happens between matching layers even though physical bits only travel at the bottom.',
    ],
    visual: {
      kind: 'diagram',
      caption: 'Encapsulation path from application to wire',
      steps: [
        'Application data',
        'Transport header + data (Segment)',
        'Network header + segment (Datagram/Packet)',
        'Link header + packet + trailer (Frame)',
        'Physical signals (Bits)',
      ],
    },
    realWorldNote:
      'In real operating systems, protocol layering lets the kernel handle TCP/IP and device drivers while user apps only call socket APIs. Capturing traffic in Wireshark literally displays these nested headers from Ethernet up to HTTP.',
    questions: [
      {
        id: 'm1-pl-q1',
        type: 'mcq',
        prompt:
          'What happens during encapsulation as data moves down the protocol stack on a sender?',
        options: [
          'Each layer removes one header to save bandwidth',
          'Each layer adds its own control header (and optionally a trailer)',
          'All headers are merged into a single physical-layer byte',
          'Encryption is applied at every layer automatically',
        ],
        correctIndex: 1,
        explanation:
          'Encapsulation wraps the upper-layer PDU with the current layer header before passing it down.',
      },
      {
        id: 'm1-pl-q2',
        type: 'mcq',
        prompt: 'What is the main engineering benefit of protocol layering?',
        options: [
          'It eliminates propagation delay',
          'It guarantees zero packet loss',
          'Modularity: one layer implementation can change without breaking others',
          'It removes the need for hardware addresses',
        ],
        correctIndex: 2,
        explanation:
          'Layering isolates responsibilities behind interfaces, allowing independent evolution of each layer.',
      },
    ],
  },
  {
    id: 'm1-tcpip-suite',
    moduleId: 'mod-1',
    order: 5,
    title: 'TCP/IP protocol suite',
    simulationId: 'sim-01',
    simulationStatus: 'included',
    summary:
      'The five-layer Internet architecture—Application, Transport, Network, Data Link, and Physical—and its core protocols.',
    notes: [
      'The TCP/IP protocol suite is the practical architecture that powers the modern Internet. It is commonly taught as five layers: Physical, Data Link, Network (Internet), Transport, and Application. Each layer uses distinct addressing to deliver data to the right destination.',
      'At the Application layer, protocols such as HTTP, DNS, and SMTP format user messages. The Transport layer (TCP or UDP) uses port numbers to deliver segments to the correct running process. The Network layer (IP) uses logical IP addresses to route datagrams across interconnected networks.',
      'Below IP, the Data Link layer uses link-layer (MAC) addresses to move frames across a single hop, and the Physical layer transmits individual bits as electrical, optical, or radio signals. Routers inspect up to the Network layer, whereas hosts implement all five layers.',
    ],
    visual: {
      kind: 'table',
      caption: 'Five-layer TCP/IP suite overview',
      headers: ['Layer', 'PDU name', 'Addressing', 'Example protocols'],
      rows: [
        ['5. Application', 'Message', 'Names / URIs', 'HTTP, DNS, SMTP'],
        ['4. Transport', 'Segment / Datagram', 'Port numbers', 'TCP, UDP'],
        ['3. Network', 'Datagram / Packet', 'IP addresses', 'IPv4, IPv6, ICMP'],
        ['2. Data Link', 'Frame', 'MAC addresses', 'Ethernet, Wi-Fi, PPP'],
        ['1. Physical', 'Bit', 'None (signals)', 'Copper, Fibre, Radio'],
      ],
    },
    realWorldNote:
      'Every web request from your phone traverses this five-layer TCP/IP stack: DNS and HTTP at the top, TCP ports in the middle, IP routing across ISP hops, and Wi-Fi or cellular frames at the edge.',
    questions: [
      {
        id: 'm1-tcpip-q1',
        type: 'mcq',
        prompt:
          'Which TCP/IP layer uses port numbers to identify specific application processes on a host?',
        options: ['Physical', 'Data Link', 'Network', 'Transport'],
        correctIndex: 3,
        explanation:
          'Transport protocols (TCP and UDP) multiplex and demultiplex traffic using source and destination port numbers.',
      },
      {
        id: 'm1-tcpip-q2',
        type: 'mcq',
        prompt:
          'Up to which TCP/IP layer does a standard Internet router process a forwarded packet?',
        options: ['Data Link layer', 'Network layer', 'Transport layer', 'Application layer'],
        correctIndex: 1,
        explanation:
          'Routers decapsulate the frame to inspect the Network-layer IP header and forward the packet to the next hop.',
      },
    ],
  },
  {
    id: 'm1-osi-model',
    moduleId: 'mod-1',
    order: 6,
    title: 'OSI model',
    simulationId: 'sim-01',
    simulationStatus: 'included',
    summary:
      'The seven-layer ISO reference model and how its Session and Presentation layers map onto TCP/IP.',
    notes: [
      'The Open Systems Interconnection (OSI) model, standardized by ISO, defines a seven-layer reference framework: Physical, Data Link, Network, Transport, Session, Presentation, and Application. Although TCP/IP won deployment on the Internet, OSI remains the standard vocabulary for describing network functions.',
      'The bottom four layers of OSI align closely with the bottom four layers of the five-layer TCP/IP model. OSI splits the top responsibilities into three distinct layers: Session (dialog control and synchronization checkpoints), Presentation (data translation, compression, and encryption), and Application (user-facing network services).',
      'In TCP/IP, Session and Presentation duties are not separate OS layers; instead, applications or libraries such as TLS and JSON/UTF-8 serializers implement them inside the Application layer. Remembering both models makes it easy to translate between textbook diagrams and real packet captures.',
    ],
    visual: {
      kind: 'table',
      caption: 'OSI 7-layer to TCP/IP 5-layer mapping',
      headers: ['OSI Layer', 'Primary role', 'TCP/IP equivalent'],
      rows: [
        ['7. Application', 'User network services', 'Application'],
        ['6. Presentation', 'Encoding, compression, encryption', 'Application (e.g. TLS, JSON)'],
        ['5. Session', 'Dialog control and checkpoints', 'Application'],
        ['4. Transport', 'Process-to-process delivery', 'Transport'],
        ['3. Network', 'Host-to-host routing', 'Network'],
        ['2. Data Link', 'Hop-to-hop framing and access', 'Data Link'],
        ['1. Physical', 'Bit transmission over medium', 'Physical'],
      ],
    },
    realWorldNote:
      'Network engineers routinely refer to switches as Layer 2 devices, routers as Layer 3 devices, and firewalls or TLS terminators as Layer 4–7 devices using OSI numbering.',
    questions: [
      {
        id: 'm1-osi-q1',
        type: 'mcq',
        prompt:
          'Which two OSI layers have no separate dedicated layers in the TCP/IP suite and are folded into Application?',
        options: [
          'Physical and Data Link',
          'Network and Transport',
          'Session and Presentation',
          'Data Link and Session',
        ],
        correctIndex: 2,
        explanation:
          'TCP/IP leaves Session (Layer 5) and Presentation (Layer 6) functions to applications and libraries.',
      },
      {
        id: 'm1-osi-q2',
        type: 'numeric',
        prompt: 'How many layers does the ISO OSI reference model define?',
        expected: 7,
        tolerance: 0,
        unit: 'layers',
        explanation: 'The OSI model consists of 7 layers, from Physical (1) to Application (7).',
      },
    ],
  },
  {
    id: 'm1-physical-layer-intro',
    moduleId: 'mod-1',
    order: 7,
    title: 'Introduction to physical layer',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Analog vs digital signals, bandwidth, bit rate, and transmission impairments like attenuation, distortion, and noise.',
    notes: [
      'The physical layer converts binary frames into electromagnetic or optical signals suitable for a medium. Signals can be analog (continuous waveforms) or digital (discrete voltage or light levels). A periodic signal is characterized by its peak amplitude, frequency, and phase.',
      'Channel capacity depends on bandwidth and noise. Nyquist defined the theoretical maximum bit rate for a noiseless channel of bandwidth B with L signal levels as 2 * B * log2(L). Shannon extended this to noisy channels: C = B * log2(1 + SNR), where SNR is the signal-to-noise power ratio.',
      'Real channels suffer three impairments: attenuation (loss of signal energy over distance, measured in decibels), distortion (different frequency components arriving at different speeds), and noise (thermal, induced, crosstalk, or impulse interference).',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm1-phy-q1',
        type: 'mcq',
        prompt:
          'Which impairment occurs because different frequency components of a composite signal travel at different speeds?',
        options: ['Attenuation', 'Distortion', 'Thermal noise', 'Crosstalk'],
        correctIndex: 1,
        explanation:
          'Dispersion/distortion alters signal shape when frequency components experience different propagation velocities.',
      },
      {
        id: 'm1-phy-q2',
        type: 'numeric',
        prompt:
          'Using Nyquist formula 2 * B * log2(L), what is the max bit rate (in kbps) for a noiseless 3 kHz channel with 4 signal levels?',
        expected: 12,
        tolerance: 0,
        unit: 'kbps',
        explanation: '2 * 3 kHz * log2(4) = 6 * 2 = 12 kbps.',
      },
    ],
  },
  {
    id: 'm1-guided-media',
    moduleId: 'mod-1',
    order: 8,
    title: 'Guided media',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Twisted-pair cable, coaxial cable, and optical fibre—how they guide energy and resist interference.',
    notes: [
      'Guided media provide a physical conduit that directs signals from sender to receiver. Twisted-pair cable pairs two insulated copper wires twisted together so external electromagnetic interference affects both wires nearly equally, cancelling out noise. Unshielded twisted pair (UTP) is standard in Ethernet LANs, while shielded twisted pair (STP) adds foil for noisy environments.',
      'Coaxial cable places a central copper conductor inside an insulating layer, a braided metal shield, and an outer jacket. The outer shield blocks external noise better than UTP and supports higher bandwidths for cable broadband and instrumentation.',
      'Optical fibre transmits pulses of light through a glass or plastic core surrounded by cladding with a lower refractive index, keeping light trapped via total internal reflection. Fibre offers enormous bandwidth, low attenuation over kilometres, and complete immunity to electromagnetic interference.',
    ],
    visual: {
      kind: 'table',
      caption: 'Guided transmission media characteristics',
      headers: ['Medium', 'Signal type', 'EMI immunity', 'Typical use'],
      rows: [
        ['Twisted pair (UTP)', 'Electrical', 'Moderate (twisting)', 'Office LANs, patch cords'],
        ['Coaxial cable', 'Electrical', 'Good (shielded)', 'Cable broadband'],
        ['Optical fibre', 'Light pulses', 'Complete', 'Backbones, long-haul'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm1-gm-q1',
        type: 'mcq',
        prompt:
          'Why are the two copper conductors in a twisted-pair cable twisted around each other?',
        options: [
          'To increase physical tensile strength only',
          'To cancel out electromagnetic interference equally on both wires',
          'To convert electrical signals into light',
          'To eliminate the need for connectors',
        ],
        correctIndex: 1,
        explanation:
          'Twisting ensures both wires receive similar noise exposure, allowing differential receivers to cancel interference.',
      },
      {
        id: 'm1-gm-q2',
        type: 'mcq',
        prompt: 'Which physical phenomenon keeps light inside the core of an optical fibre?',
        options: ['Total internal reflection', 'Skin effect', 'Magnetic induction', 'Crosstalk'],
        correctIndex: 0,
        explanation:
          'Because the core has a higher refractive index than the cladding, light striking the boundary above the critical angle reflects back inside.',
      },
    ],
  },
  {
    id: 'm1-unguided-media',
    moduleId: 'mod-1',
    order: 9,
    title: 'Unguided media and wireless transmission',
    simulationId: null,
    simulationStatus: 'later',
    summary: 'Radio, microwave, and infrared propagation modes—ground, sky, and line-of-sight.',
    notes: [
      'Unguided media carry electromagnetic waves through air or vacuum without a physical conductor. Wireless propagation follows three paths depending on frequency: ground-wave propagation hugs the Earth curvature at low frequencies, sky-wave propagation bounces off the ionosphere at medium-to-high frequencies, and line-of-sight propagation travels straight between antennas at very high frequencies.',
      'Radio waves are generally omnidirectional, meaning a single transmitting antenna can reach receivers in all directions and penetrate walls, making them ideal for broadcast radio, cellular networks, and Wi-Fi.',
      'Microwaves are higher-frequency waves focused into narrow beams by parabolic or horn antennas for point-to-point terrestrial towers and satellite links; they require clear line of sight. Infrared waves operate at even higher frequencies for short-range indoor links such as remote controls and cannot pass through solid walls.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm1-um-q1',
        type: 'mcq',
        prompt:
          'Which propagation mode relies on signals reflecting off the ionosphere back toward Earth?',
        options: ['Ground propagation', 'Sky propagation', 'Guided propagation', 'Infrared bounce'],
        correctIndex: 1,
        explanation:
          'Sky-wave propagation refracts and reflects radio waves off the charged ionosphere layer.',
      },
      {
        id: 'm1-um-q2',
        type: 'mcq',
        prompt: 'Why is infrared communication naturally confined to a single room?',
        options: [
          'It requires copper shielding',
          'It cannot penetrate solid walls',
          'It only travels through coaxial cable',
          'It reflects off the ionosphere',
        ],
        correctIndex: 1,
        explanation:
          'Infrared waves are blocked by opaque walls, preventing interference between adjacent rooms.',
      },
    ],
  },
  {
    id: 'm1-packet-switching',
    moduleId: 'mod-1',
    order: 10,
    title: 'Packet switching and its types',
    simulationId: null,
    simulationStatus: 'later',
    summary: 'Comparing circuit switching with datagram and virtual-circuit packet switching.',
    notes: [
      'Switched networks connect distant nodes through intermediate switches. Circuit switching reserves a dedicated physical path and fixed bandwidth for the entire call duration—predictable delay, but idle capacity is wasted during silence.',
      'Packet switching breaks messages into small packets that share links dynamically using store-and-forward transmission. There is no dedicated circuit; packets queue at switches when links are busy, trading occasional variable delay for much higher link utilization.',
      'Packet switching has two styles. In a datagram network (like IP), every packet carries the full destination address and is routed independently, so packets can take different paths or arrive out of order. In a virtual-circuit network, a setup phase establishes a path and assigns short virtual-circuit identifiers so all packets follow the same route in order.',
    ],
    visual: {
      kind: 'table',
      caption: 'Circuit switching vs Datagram vs Virtual-Circuit',
      headers: ['Property', 'Circuit switching', 'Datagram packet', 'Virtual-circuit packet'],
      rows: [
        ['Setup phase', 'Required', 'None', 'Required'],
        ['Dedicated bandwidth', 'Yes', 'No (shared)', 'Shared (optional reservation)'],
        ['Path per message', 'Fixed', 'Can vary per packet', 'Fixed for session'],
        ['In-order delivery', 'Always', 'Not guaranteed', 'Preserved along VC'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm1-ps-q1',
        type: 'mcq',
        prompt:
          'In which switching approach does each packet carry a full destination address and get routed independently?',
        options: [
          'Circuit switching',
          'Datagram packet switching',
          'Virtual-circuit switching',
          'Space-division switching',
        ],
        correctIndex: 1,
        explanation:
          'Datagram networks are connectionless: switches route each packet independently using its destination address.',
      },
      {
        id: 'm1-ps-q2',
        type: 'mcq',
        prompt:
          'Why is packet switching generally more efficient than circuit switching for bursty computer traffic?',
        options: [
          'It reserves idle bandwidth for every host',
          'It allows statistical multiplexing of links among many users',
          'It eliminates all queuing delay',
          'It requires no headers',
        ],
        correctIndex: 1,
        explanation:
          'Links are shared dynamically on demand, so idle periods from one host can be used by another.',
      },
    ],
  },
];
