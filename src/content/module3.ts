import type { TopicLesson } from './schema';

export const MODULE_3_TOPICS: readonly TopicLesson[] = [
  {
    id: 'm3-network-layer-services',
    moduleId: 'mod-3',
    order: 1,
    title: 'Network layer services',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Host-to-host packetizing, forwarding at each router, and global routing across interconnected networks.',
    notes: [
      'The network layer delivers packets from a source host to a destination host across multiple intermediate routers. Unlike the data link layer, which only moves frames across one physical hop, the network layer provides end-to-end logical addressing and path selection.',
      'Two distinct functions work together inside routers. Forwarding is the fast, local data-plane action of taking an arriving packet on an input interface, looking up its destination in a forwarding table, and moving it to the matching output interface. Routing is the control-plane process of computing those forwarding tables across the whole topology.',
      'On the Internet, IP provides a connectionless, best-effort service: routers make no guarantee against packet loss, duplication, or out-of-order arrival, leaving reliability to upper layers such as TCP.',
    ],
    visual: {
      kind: 'table',
      caption: 'Forwarding vs Routing at the network layer',
      headers: ['Function', 'Scope', 'Timescale', 'Plane'],
      rows: [
        [
          'Forwarding',
          'Single router (input -> output port)',
          'Per-packet (nanoseconds)',
          'Data plane',
        ],
        ['Routing', 'Entire network topology', 'Seconds to minutes', 'Control plane'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm3-nls-q1',
        type: 'mcq',
        prompt:
          'Which term describes a router moving an individual arriving packet from an input port to an output port using its table?',
        options: ['Routing', 'Forwarding', 'Framing', 'Multiplexing'],
        correctIndex: 1,
        explanation:
          'Forwarding is the per-packet local lookup and switching action; routing builds the tables.',
      },
      {
        id: 'm3-nls-q2',
        type: 'mcq',
        prompt: 'What does "best-effort delivery" mean in the IP network layer?',
        options: [
          'IP guarantees zero packet loss',
          'IP retries lost packets at every router',
          'IP tries to deliver packets without guaranteeing arrival, order, or integrity',
          'IP encrypts every packet automatically',
        ],
        correctIndex: 2,
        explanation:
          'IP offers connectionless best-effort delivery and relies on transport protocols like TCP when reliability is needed.',
      },
    ],
  },
  {
    id: 'm3-packet-switching',
    moduleId: 'mod-3',
    order: 2,
    title: 'Packet switching (network layer)',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Store-and-forward datagram forwarding across routers vs virtual-circuit label switching.',
    notes: [
      'At the network layer, packet switching moves datagrams hop by hop through routers using store-and-forward: a router receives the entire incoming frame, extracts the network-layer packet, inspects its header, and queues it for the next link.',
      'In connectionless datagram switching (used by IPv4 and IPv6), routers look up the destination IP address in their forwarding table using longest-prefix matching. Because each packet is routed independently, topology changes can reroute subsequent packets mid-flow without tearing down a circuit.',
      'In virtual-circuit network-layer switching, a signalling protocol establishes a path first and assigns short labels at each hop. Packets carry only the local label, allowing fast fixed-length table indexing at intermediate switches.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm3-ps-q1',
        type: 'mcq',
        prompt:
          'When multiple prefixes in an IP forwarding table match a destination address, which rule selects the next hop?',
        options: [
          'Shortest prefix match',
          'Longest prefix match',
          'Lowest port number',
          'Random selection',
        ],
        correctIndex: 1,
        explanation:
          'Routers always pick the most specific route—the matching entry with the longest subnet mask.',
      },
      {
        id: 'm3-ps-q2',
        type: 'mcq',
        prompt: 'What does store-and-forward mean at a network router?',
        options: [
          'Forwarding the first bit before the rest arrives',
          'Receiving the entire packet before inspecting and transmitting it onward',
          'Archiving every packet to disk for 30 days',
          'Broadcasting every packet out all ports',
        ],
        correctIndex: 1,
        explanation:
          'Store-and-forward routers buffer and validate the full frame/packet before forwarding it.',
      },
    ],
  },
  {
    id: 'm3-ipv4-address',
    moduleId: 'mod-3',
    order: 3,
    title: 'IPv4 address',
    simulationId: 'sim-10',
    simulationStatus: 'included',
    summary:
      '32-bit dotted-decimal addresses, classful vs CIDR notation, subnet masks, and subnetting calculations.',
    notes: [
      'An IPv4 address is a 32-bit identifier written in dotted-decimal notation as four 8-bit octets (for example, 192.168.10.1). Every IPv4 address splits into a network prefix identifying the subnet and a host suffix identifying the interface on that subnet.',
      'Early networks used classful addressing (Classes A, B, and C with fixed 8-, 16-, and 24-bit prefixes), which wasted huge blocks of addresses. Modern networks use Classless Inter-Domain Routing (CIDR), writing a slash prefix length such as /26 to place the network-host boundary at any bit position.',
      'Given an IPv4 address and prefix length /p, the subnet mask has p leading 1s followed by 32 - p zeros. Bitwise ANDing the IP with the mask yields the network address; setting all host bits to 1 yields the broadcast address, leaving 2^(32 - p) - 2 usable host addresses.',
    ],
    visual: {
      kind: 'table',
      caption: 'Common CIDR prefixes and usable host counts',
      headers: ['CIDR prefix', 'Subnet mask', 'Total addresses', 'Usable hosts'],
      rows: [
        ['/24', '255.255.255.0', '256', '254'],
        ['/25', '255.255.255.128', '128', '126'],
        ['/26', '255.255.255.192', '64', '62'],
        ['/30', '255.255.255.252', '4', '2'],
      ],
    },
    realWorldNote:
      'ISP engineers use Variable Length Subnet Masking (VLSM) to carve a single IPv4 allocation into /30 point-to-point router links and larger /24 or /26 customer LANs without wasting scarce addresses.',
    questions: [
      {
        id: 'm3-ip4-q1',
        type: 'numeric',
        prompt:
          'How many usable host IPv4 addresses exist in a /26 subnet (excluding network and broadcast)?',
        expected: 62,
        tolerance: 0,
        unit: 'hosts',
        explanation: 'A /26 leaves 32 - 26 = 6 host bits: 2^6 - 2 = 64 - 2 = 62 usable hosts.',
      },
      {
        id: 'm3-ip4-q2',
        type: 'mcq',
        prompt: 'What is the network address for host 192.168.1.130/25?',
        options: ['192.168.1.0', '192.168.1.128', '192.168.1.192', '192.168.1.255'],
        correctIndex: 1,
        explanation:
          'A /25 mask (255.255.255.128) splits the /24 into .0-.127 and .128-.255; 130 falls in 192.168.1.128/25.',
      },
    ],
  },
  {
    id: 'm3-ipv4-datagram',
    moduleId: 'mod-3',
    order: 4,
    title: 'IPv4 datagram',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'IPv4 header fields, Time to Live (TTL), header checksum, and fragmentation across links with smaller MTUs.',
    notes: [
      'An IPv4 datagram consists of a variable-length header (20 bytes without options) followed by the upper-layer payload. Key header fields include Version (4), Header Length (IHL), Total Length, Protocol (identifying TCP, UDP, or ICMP), Source IP, and Destination IP.',
      'The Time to Live (TTL) field prevents packets from looping forever in routing misconfigurations: each router decrements TTL by 1 and drops the packet if TTL reaches 0, sending an ICMP Time Exceeded message back. Because TTL changes at every hop, each router also recomputes the IPv4 header checksum.',
      'If a datagram exceeds the Maximum Transmission Unit (MTU) of an outgoing link and the Don-t Fragment (DF) flag is clear, a router fragments it into smaller packets using Identification, Flags, and Fragment Offset fields; only the destination host reassembles them.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm3-ip4d-q1',
        type: 'numeric',
        prompt: 'What is the minimum size in bytes of an IPv4 header when no options are present?',
        expected: 20,
        tolerance: 0,
        unit: 'bytes',
        explanation:
          'A standard IPv4 header without options has five 32-bit words, which equals 20 bytes.',
      },
      {
        id: 'm3-ip4d-q2',
        type: 'mcq',
        prompt:
          'Which IPv4 header field prevents packets from circulating indefinitely in a routing loop?',
        options: ['Protocol', 'Identification', 'Time to Live (TTL)', 'Fragment Offset'],
        correctIndex: 2,
        explanation:
          'Each router decrements TTL by 1 and discards the datagram when TTL hits zero.',
      },
    ],
  },
  {
    id: 'm3-ipv6-datagram',
    moduleId: 'mod-3',
    order: 5,
    title: 'IPv6 datagram',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      '128-bit addressing, simplified fixed 40-byte header, and moving fragmentation and checksums out of routers.',
    notes: [
      'IPv6 was designed to solve IPv4 address exhaustion and simplify router processing. IPv6 expands addresses from 32 bits to 128 bits, written as eight 16-bit hexadecimal groups separated by colons (with :: allowed once to compress consecutive all-zero groups).',
      'Despite addresses being four times longer, the base IPv6 header is streamlined to a fixed 40 bytes. Fields like IHL, Identification, Flags, Fragment Offset, and Header Checksum were removed from the base header so routers no longer recompute checksums at every hop.',
      'IPv6 routers never fragment packets in transit; senders use Path MTU Discovery to size packets beforehand. Optional features such as routing extensions or fragmentation live in chained extension headers indicated by the Next Header field.',
    ],
    visual: {
      kind: 'table',
      caption: 'IPv4 vs IPv6 base header comparison',
      headers: ['Feature', 'IPv4', 'IPv6'],
      rows: [
        ['Address length', '32 bits', '128 bits'],
        ['Base header size', '20 bytes (variable with options)', '40 bytes (fixed)'],
        ['Header checksum', 'Present (updated per hop)', 'Removed'],
        ['Router fragmentation', 'Allowed', 'Not allowed (source only)'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm3-ip6-q1',
        type: 'numeric',
        prompt: 'How many bits are in an IPv6 address?',
        expected: 128,
        tolerance: 0,
        unit: 'bits',
        explanation: 'IPv6 uses 128-bit addresses (eight 16-bit hex groups).',
      },
      {
        id: 'm3-ip6-q2',
        type: 'mcq',
        prompt: 'Why did IPv6 remove the header checksum from its base header?',
        options: [
          'IPv6 packets never experience bit errors',
          'Link-layer CRCs and transport-layer checksums already verify integrity, speeding up router forwarding',
          'Routers cannot compute addition',
          'IPv6 only runs over optical fibre',
        ],
        correctIndex: 1,
        explanation:
          'Removing the per-hop IP header checksum avoids recomputation when Hop Limit is decremented.',
      },
    ],
  },
  {
    id: 'm3-routing-intro',
    moduleId: 'mod-3',
    order: 6,
    title: 'Introduction to routing algorithms',
    simulationId: 'sim-13',
    simulationStatus: 'included',
    summary:
      'Modeling networks as weighted graphs and comparing global (link-state) vs decentralized (distance-vector) routing.',
    notes: [
      'A routing algorithm computes the lowest-cost path from source to destination across a graph of routers (nodes) and links (edges). Edge weights represent metrics such as hop count, inverse bandwidth, delay, or monetary cost.',
      'Algorithms are classified by how much information each router sees. Global routing algorithms (such as Dijkstra shortest-path) require every router to hold a complete map of the network and all link costs. Decentralized algorithms (such as Bellman-Ford) compute paths iteratively using only local link costs and distance vectors received from immediate neighbours.',
      'Routing can also be static (manually configured, slow to adapt) or dynamic (automatically recomputed when links fail or costs change).',
    ],
    visual: null,
    realWorldNote:
      'Interior routing inside a university or enterprise network relies on dynamic algorithms so traffic automatically reroutes around a cut fibre link within seconds.',
    questions: [
      {
        id: 'm3-ri-q1',
        type: 'mcq',
        prompt:
          'Which routing class computes shortest paths iteratively using only neighbour-supplied distance estimates and local link costs?',
        options: [
          'Global link-state routing',
          'Decentralized distance-vector routing',
          'Static routing',
          'Flooding',
        ],
        correctIndex: 1,
        explanation:
          'Distance-vector algorithms are decentralized and rely on neighbour exchanges rather than a full topology map.',
      },
      {
        id: 'm3-ri-q2',
        type: 'mcq',
        prompt: 'In graph models of routing, what do graph edges and their weights represent?',
        options: [
          'Hosts and MAC addresses',
          'Communication links and routing cost metrics (such as hop count or delay)',
          'TCP ports and buffer sizes',
          'DNS domains and TTLs',
        ],
        correctIndex: 1,
        explanation:
          'Routers are graph vertices and links are weighted edges representing path cost.',
      },
    ],
  },
  {
    id: 'm3-dvr',
    moduleId: 'mod-3',
    order: 7,
    title: 'Distance Vector Routing (DVR)',
    simulationId: 'sim-13',
    simulationStatus: 'included',
    summary:
      'Bellman-Ford table exchanges between neighbours, convergence, and the count-to-infinity problem.',
    notes: [
      'In Distance Vector Routing (DVR), each router maintains a vector (table) listing its best known cost and next hop to every destination. Initially, a router only knows the cost to its directly attached neighbours and sets all other destinations to infinity.',
      'Periodically or on change, each router sends its distance vector to its immediate neighbours. Using the Bellman-Ford equation, router x updates its distance to destination y as min over all neighbours v of (cost(x, v) + D_v(y)). After enough rounds, tables converge to true shortest paths.',
      'DVR reacts quickly to good news (shorter paths) but slowly to bad news (link failures), causing the count-to-infinity problem where two neighbours bounce stale routes back and forth. Mitigations include split horizon (do not advertise a route back to the neighbour learned from) and poison reverse.',
    ],
    visual: {
      kind: 'diagram',
      caption: 'Distance Vector Routing update cycle',
      steps: [
        'Initialize table with direct neighbour costs',
        'Send distance vector to immediate neighbours',
        'Receive neighbour vectors and apply Bellman-Ford',
        'Update next hop if new path is shorter',
        'Repeat until no table entries change (convergence)',
      ],
    },
    realWorldNote:
      'Classic distance-vector ideas still appear in RIP and in wireless mesh protocols where lightweight nodes only track neighbour summaries rather than full network graphs.',
    questions: [
      {
        id: 'm3-dvr-q1',
        type: 'mcq',
        prompt: 'What causes the count-to-infinity problem in Distance Vector Routing?',
        options: [
          'Link-state databases growing too large',
          'Neighbours advertising stale indirect routes back to each other after a link fails',
          'CRC checksum failures',
          'Exhaustion of TCP sequence numbers',
        ],
        correctIndex: 1,
        explanation:
          'Without loop prevention, routers mistake a neighbour stale path for an alternate route and increment cost each round.',
      },
      {
        id: 'm3-dvr-q2',
        type: 'mcq',
        prompt: 'What does split horizon do to mitigate routing loops?',
        options: [
          'Doubles all link weights',
          'Avoids advertising a route back out the interface from which it was learned',
          'Forces every router to run Dijkstra',
          'Drops packets with TTL > 1',
        ],
        correctIndex: 1,
        explanation:
          'Split horizon suppresses advertising a learned route back to the neighbour that provided it.',
      },
    ],
  },
  {
    id: 'm3-lsr',
    moduleId: 'mod-3',
    order: 8,
    title: 'Link State Routing (LSR)',
    simulationId: 'sim-14',
    simulationStatus: 'included',
    summary:
      'Reliable LSA flooding, building a synchronized link-state database, and running Dijkstra shortest-path first.',
    notes: [
      'In Link State Routing (LSR), every router discovers its immediate neighbours and measures the cost of its attached links, packaging that local snapshot into a Link State Advertisement (LSA).',
      'Routers flood their LSAs reliably to all other routers in the routing domain. Sequence numbers and aging timers ensure every router stores only the freshest LSA from each origin, resulting in an identical Link-State Database (LSDB) across the entire network.',
      'Once its LSDB is complete, each router independently runs Dijkstra shortest-path first (SPF) algorithm to build a loop-free shortest-path tree rooted at itself, then populates its forwarding table with the first hop along each shortest path.',
    ],
    visual: {
      kind: 'diagram',
      caption: 'Link State Routing workflow',
      steps: [
        'Discover neighbours and measure local link costs',
        'Build Link State Advertisement (LSA)',
        'Flood LSA reliably across all routers',
        'Assemble identical Link-State Database (LSDB)',
        'Run Dijkstra SPF to compute forwarding table',
      ],
    },
    realWorldNote:
      'Data-center fabrics and ISP core networks favour Link State Routing because every router shares the same map and converges within sub-second intervals after a link cut.',
    questions: [
      {
        id: 'm3-lsr-q1',
        type: 'mcq',
        prompt: 'What does a router flood to peers in Link State Routing?',
        options: [
          'Its entire forwarding table',
          'A Link State Advertisement describing its directly attached links and costs',
          'Every user data packet',
          'Its ARP cache',
        ],
        correctIndex: 1,
        explanation:
          'Each router only advertises its own local link states; peers assemble the full graph from all LSAs.',
      },
      {
        id: 'm3-lsr-q2',
        type: 'mcq',
        prompt:
          'Which algorithm does each LSR router run on its Link-State Database to build its shortest-path tree?',
        options: ['Bellman-Ford', 'Dijkstra SPF', 'CRC-32', 'Stop-and-Wait'],
        correctIndex: 1,
        explanation:
          'Dijkstra Shortest Path First computes minimum-cost paths from the local router to all destinations.',
      },
    ],
  },
  {
    id: 'm3-pvr',
    moduleId: 'mod-3',
    order: 9,
    title: 'Path Vector Routing (PVR)',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Advertising full autonomous-system paths so inter-domain routers detect loops immediately and apply routing policy.',
    notes: [
      'Distance vector and link state work well inside a single organization, but scaling to the global Internet requires routing across thousands of independent Autonomous Systems (ASes) with differing business policies. Path Vector Routing (PVR) addresses this.',
      'In PVR, instead of advertising only a numeric distance, each speaker advertises the complete sequence of Autonomous Systems (the AS path) to reach a destination prefix. Before accepting an advertisement, a router checks whether its own AS number already appears in the path; if so, it rejects the route immediately, preventing loops without count-to-infinity.',
      'Because the full path is visible, organizations can also enforce policy—such as preferring a settlement-free peer over a paid transit provider regardless of hop count.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm3-pvr-q1',
        type: 'mcq',
        prompt: 'How does Path Vector Routing detect routing loops immediately?',
        options: [
          'By decrementing IPv4 TTL',
          'By checking if its own AS number is already listed in the advertised AS path',
          'By running Dijkstra on all global routers',
          'By using a 16-hop limit',
        ],
        correctIndex: 1,
        explanation:
          'Seeing its own AS identifier inside an incoming path advertisement proves a loop and causes rejection.',
      },
      {
        id: 'm3-pvr-q2',
        type: 'mcq',
        prompt: 'Why is PVR preferred over DVR for inter-domain routing?',
        options: [
          'It avoids count-to-infinity and lets ASes apply policy based on the full path',
          'It requires no IP addresses',
          'It only works inside a single LAN',
          'It eliminates TCP',
        ],
        correctIndex: 0,
        explanation:
          'Path visibility enables both instant loop detection and policy-based route selection.',
      },
    ],
  },
  {
    id: 'm3-rip',
    moduleId: 'mod-3',
    order: 10,
    title: 'RIP',
    simulationId: 'sim-13',
    simulationStatus: 'included',
    summary:
      'Routing Information Protocol—an interior DVR protocol using hop count as metric with infinity defined as 16.',
    notes: [
      'Routing Information Protocol (RIP) is an Interior Gateway Protocol (IGP) built directly on Distance Vector Routing. RIP uses hop count as its sole metric: each link adds 1 hop regardless of bandwidth, so a 10 Gbps link and a slow serial link look identical.',
      'To bound the count-to-infinity problem, RIP defines infinity as 16 hops. Any destination 16 hops away is considered unreachable, limiting RIP to small networks of at most 15 hops diameter.',
      'RIP routers broadcast or multicast their routing table every 30 seconds over UDP, and use split horizon with poison reverse plus hold-down timers to stabilize routes after a link failure.',
    ],
    visual: null,
    realWorldNote:
      'Although largely replaced by OSPF in modern enterprise cores, RIP remains common in small branch routers and lab exercises because it requires minimal configuration.',
    questions: [
      {
        id: 'm3-rip-q1',
        type: 'numeric',
        prompt: 'In RIP, what hop count value represents "infinity" (unreachable destination)?',
        expected: 16,
        tolerance: 0,
        unit: 'hops',
        explanation: 'RIP limits valid paths to 15 hops and treats hop count 16 as unreachable.',
      },
      {
        id: 'm3-rip-q2',
        type: 'mcq',
        prompt: 'What metric does RIP use to compare candidate paths?',
        options: [
          'Link bandwidth',
          'Hop count',
          'Propagation latency in ms',
          'Packet loss percentage',
        ],
        correctIndex: 1,
        explanation: 'RIP selects routes strictly by minimum hop count.',
      },
    ],
  },
  {
    id: 'm3-ospf',
    moduleId: 'mod-3',
    order: 11,
    title: 'OSPF',
    simulationId: 'sim-14',
    simulationStatus: 'included',
    summary:
      'Open Shortest Path First—an interior LSR protocol with bandwidth-based cost metrics and hierarchical areas.',
    notes: [
      'Open Shortest Path First (OSPF) is a widely deployed Interior Gateway Protocol based on Link State Routing. Unlike RIP, OSPF has no 15-hop ceiling and assigns link costs based on configurable metrics—typically inversely proportional to interface bandwidth so faster links are preferred.',
      'To scale to large enterprise and ISP networks, OSPF divides an Autonomous System into hierarchical areas connected to a central backbone area (Area 0). Routers inside an area flood detailed LSAs only within that area, keeping Link-State Databases and Dijkstra computations small.',
      'Area Border Routers (ABRs) summarize reachability between areas, while OSPF runs directly over IP and supports authentication and equal-cost multipath load balancing.',
    ],
    visual: null,
    realWorldNote:
      'Campus networks and telecom backbones use OSPF Area 0 backbones so a link flap inside one building only triggers SPF recalculation in that area.',
    questions: [
      {
        id: 'm3-ospf-q1',
        type: 'numeric',
        prompt:
          'In OSPF hierarchical design, what is the area number of the mandatory backbone area?',
        expected: 0,
        tolerance: 0,
        explanation: 'Area 0 (0.0.0.0) is the OSPF backbone area connecting all other areas.',
      },
      {
        id: 'm3-ospf-q2',
        type: 'mcq',
        prompt: 'Why does OSPF divide large networks into multiple areas?',
        options: [
          'To limit LSA flooding and reduce Dijkstra computation size',
          'To enforce a 15-hop maximum diameter',
          'To replace IP addresses with MAC addresses',
          'To disable shortest-path routing',
        ],
        correctIndex: 0,
        explanation: 'Areas confine detailed topology LSAs locally, improving scalability.',
      },
    ],
  },
  {
    id: 'm3-bgp',
    moduleId: 'mod-3',
    order: 12,
    title: 'BGP',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Border Gateway Protocol—the inter-domain path-vector protocol connecting Autonomous Systems across the Internet.',
    notes: [
      'Border Gateway Protocol (BGP) is the sole inter-domain routing protocol that glues the global Internet together. BGP uses Path Vector Routing over reliable TCP connections between peer routers to exchange Network Layer Reachability Information (prefix + AS path + attributes).',
      'External BGP (eBGP) runs between routers in different Autonomous Systems, while Internal BGP (iBGP) distributes those external routes across routers inside the same AS. Rather than minimizing raw hop count, BGP evaluates policy attributes such as Local Preference, AS-PATH length, and Multi-Exit Discriminator (MED).',
      'Because BGP trusts peers by default unless filtered, misconfigured advertisements can cause prefix hijacks or route leaks—making route filtering and RPKI origin validation essential in production.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm3-bgp-q1',
        type: 'mcq',
        prompt: 'Which transport protocol does BGP use to maintain reliable peering sessions?',
        options: ['UDP', 'TCP', 'ICMP', 'ARP'],
        correctIndex: 1,
        explanation: 'BGP runs over TCP so route updates are delivered reliably and in order.',
      },
      {
        id: 'm3-bgp-q2',
        type: 'mcq',
        prompt: 'What is the difference between eBGP and iBGP?',
        options: [
          'eBGP peers sit in different Autonomous Systems; iBGP peers sit in the same AS',
          'eBGP uses link-state flooding; iBGP uses RIP',
          'eBGP is for IPv6 only; iBGP is for IPv4 only',
          'iBGP runs over raw Ethernet frames',
        ],
        correctIndex: 0,
        explanation:
          'eBGP exchanges routes across AS boundaries, whereas iBGP propagates them internally.',
      },
    ],
  },
  {
    id: 'm3-multicast-mospf',
    moduleId: 'mod-3',
    order: 13,
    title: 'Multicast routing, MOSPF',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'One-to-many group delivery, Reverse Path Forwarding, and Multicast OSPF shortest-path trees.',
    notes: [
      'Unicast sends one copy per receiver and broadcast floods everyone on a segment, whereas multicast delivers a single stream efficiently to a specific group of subscribed receivers. Routers duplicate packets only at branch points where paths toward group members diverge.',
      'Hosts join or leave multicast groups using IGMP (for IPv4) or MLD (for IPv6). To avoid forwarding loops without flooding blindly, multicast routers use Reverse Path Forwarding (RPF): a packet is forwarded only if it arrived on the interface leading back toward the source.',
      'Multicast OSPF (MOSPF) extends OSPF by adding group-membership LSAs to the link-state database, allowing each router to compute a source-based shortest-path multicast tree for active (source, group) pairs.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm3-mc-q1',
        type: 'mcq',
        prompt: 'How does Reverse Path Forwarding (RPF) prevent multicast forwarding loops?',
        options: [
          'By forwarding only packets that arrive on the interface used to reach the source',
          'By converting multicast into TCP unicast',
          'By setting TTL to 1 on all packets',
          'By dropping packets with even IP addresses',
        ],
        correctIndex: 0,
        explanation:
          'RPF accepts a multicast packet only from the shortest-path upstream interface toward the source.',
      },
      {
        id: 'm3-mc-q2',
        type: 'mcq',
        prompt: 'How does MOSPF learn which links have active multicast receivers?',
        options: [
          'Through group-membership LSAs flooded in the OSPF domain',
          'Through DNS TXT records',
          'Through HTTP cookies',
          'Through PPP LCP negotiation',
        ],
        correctIndex: 0,
        explanation:
          'MOSPF adds group-membership LSAs so routers can prune branches without receivers.',
      },
    ],
  },
];
