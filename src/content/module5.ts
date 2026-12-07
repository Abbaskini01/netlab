import type { TopicLesson } from './schema';

export const MODULE_5_TOPICS: readonly TopicLesson[] = [
  {
    id: 'm5-client-server-intro',
    moduleId: 'mod-5',
    order: 1,
    title: 'Introduction and client-server programming',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Application-layer architectures (client-server vs peer-to-peer) and socket programming endpoints.',
    notes: [
      'The application layer is where user-facing network software lives, relying on transport-layer services below it. Most Internet services follow the client-server paradigm: an always-on server process listens on a well-known port, while client processes initiate requests whenever they need a resource.',
      'In contrast, peer-to-peer (P2P) architectures let hosts act as both clients and servers, sharing files or compute directly without depending solely on a central server farm.',
      'Programs communicate across the network through a socket—the software interface between an application process and the OS transport stack. A server creates a listening socket bound to its IP and well-known port, accepts incoming client connections, and exchanges bytes over connected sockets.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm5-cs-q1',
        type: 'mcq',
        prompt: 'What role does a socket play in network programming?',
        options: [
          'It is a physical RJ-45 wall jack',
          'It is the programming interface between an application process and the transport layer',
          'It replaces IP addressing on LANs',
          'It computes CRC-32 in hardware',
        ],
        correctIndex: 1,
        explanation:
          'Sockets expose transport-layer TCP/UDP endpoints to user-space application code.',
      },
      {
        id: 'm5-cs-q2',
        type: 'mcq',
        prompt:
          'In the client-server model, which side must be continuously running and listening on a known port?',
        options: ['The client', 'The server', 'The DNS root only', 'The Ethernet switch'],
        correctIndex: 1,
        explanation:
          'Clients initiate requests unpredictably, so the server stays up and listens on a well-known port.',
      },
    ],
  },
  {
    id: 'm5-www-http',
    moduleId: 'mod-5',
    order: 2,
    title: 'World Wide Web and HTTP',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Stateless HTTP request/response messages, persistent connections, cookies, and web caching.',
    notes: [
      'The World Wide Web links hypertext documents identified by Uniform Resource Locators (URLs) and retrieved over Hypertext Transfer Protocol (HTTP). HTTP runs over TCP (commonly port 80, or port 443 when wrapped in TLS as HTTPS) and follows a text-based request/response pattern with methods like GET, POST, PUT, and DELETE.',
      'HTTP/1.0 opened a fresh TCP connection for every object, whereas HTTP/1.1 introduced persistent connections so multiple requests and responses reuse one TCP connection, cutting handshake and slow-start overhead.',
      'Because HTTP itself is stateless, servers use cookies (Set-Cookie / Cookie headers) to track sessions across requests, and proxies or browsers use conditional GET (If-Modified-Since / ETag) to reuse cached responses.',
    ],
    visual: {
      kind: 'table',
      caption: 'Common HTTP status code classes',
      headers: ['Range', 'Category', 'Example'],
      rows: [
        ['2xx', 'Success', '200 OK'],
        ['3xx', 'Redirection / Cache', '301 Moved, 304 Not Modified'],
        ['4xx', 'Client error', '404 Not Found'],
        ['5xx', 'Server error', '500 Internal Server Error'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm5-http-q1',
        type: 'mcq',
        prompt:
          'How do persistent HTTP connections improve page load performance compared to non-persistent connections?',
        options: [
          'They eliminate DNS lookups forever',
          'They reuse a single TCP connection for multiple objects, avoiding repeated handshake delays',
          'They switch HTTP from TCP to UDP',
          'They compress images automatically',
        ],
        correctIndex: 1,
        explanation:
          'Reusing an established TCP connection avoids paying a three-way handshake and slow start for every embedded resource.',
      },
      {
        id: 'm5-http-q2',
        type: 'mcq',
        prompt: 'Why do web applications use HTTP cookies?',
        options: [
          'To encrypt Ethernet frames',
          'To maintain session state on top of a stateless HTTP protocol',
          'To compute IP checksums',
          'To replace TCP ports',
        ],
        correctIndex: 1,
        explanation:
          'HTTP servers do not inherently remember prior requests, so cookies carry session identifiers across requests.',
      },
    ],
  },
  {
    id: 'm5-ftp',
    moduleId: 'mod-5',
    order: 3,
    title: 'FTP',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'File Transfer Protocol—out-of-band control and data TCP connections in active vs passive mode.',
    notes: [
      'File Transfer Protocol (FTP) transfers files between a client and server using two separate TCP connections—a design known as out-of-band control. The control connection (port 21) stays open for the entire session to carry login credentials, directory listings, and commands.',
      'Whenever a file or directory listing is actually transferred, FTP opens a separate data connection (traditionally port 20 on the server in active mode) and closes it once that transfer finishes.',
      'In active mode, the server connects back to a client port, which is often blocked by client firewalls and NATs. In passive mode (PASV), the server opens a listening port and tells the client to initiate both the control and data connections.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm5-ftp-q1',
        type: 'numeric',
        prompt:
          'How many separate TCP connections does FTP use during an active file transfer (control + data)?',
        expected: 2,
        tolerance: 0,
        unit: 'connections',
        explanation:
          'FTP separates its persistent control connection from its per-transfer data connection.',
      },
      {
        id: 'm5-ftp-q2',
        type: 'mcq',
        prompt: 'Why is FTP passive mode (PASV) preferred behind modern NAT routers and firewalls?',
        options: [
          'It encrypts passwords with SSH',
          'The client initiates the data connection outbound to the server rather than waiting for an inbound connection',
          'It uses UDP instead of TCP',
          'It combines control and data into ICMP',
        ],
        correctIndex: 1,
        explanation:
          'Client firewalls commonly block unsolicited inbound connections from servers, which passive mode avoids.',
      },
    ],
  },
  {
    id: 'm5-email',
    moduleId: 'mod-5',
    order: 4,
    title: 'Electronic mail',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'How SMTP pushes mail between servers while POP3 and IMAP let recipients retrieve messages.',
    notes: [
      'Internet electronic mail relies on three components: user agents (mail apps), mail servers with message queues and mailboxes, and transfer/access protocols. Simple Mail Transfer Protocol (SMTP) is a push protocol over TCP (port 25 for server-to-server relay) that moves messages from the sender mail server to the recipient mail server.',
      'SMTP was originally designed for 7-bit ASCII text, so MIME extensions encode binary attachments, images, and non-ASCII characters into mail-safe text.',
      'Because a recipient laptop is not always online, SMTP delivers mail to the recipient mail server first. The user agent then pulls mail using Post Office Protocol (POP3)—which typically downloads and deletes messages—or Internet Message Access Protocol (IMAP), which keeps folders and read state synchronized on the server across devices.',
    ],
    visual: {
      kind: 'diagram',
      caption: 'End-to-end email delivery path',
      steps: [
        'Sender user agent -> Sender mail server (SMTP submission)',
        'Sender mail server -> Recipient mail server (SMTP push)',
        'Stored in recipient mailbox on server',
        'Recipient user agent pulls via IMAP or POP3',
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm5-em-q1',
        type: 'mcq',
        prompt:
          'Which protocol is used to push email from the sender mail server to the recipient mail server?',
        options: ['POP3', 'IMAP', 'SMTP', 'SNMP'],
        correctIndex: 2,
        explanation:
          'SMTP pushes mail between mail servers; POP3 and IMAP are pull protocols for user agents.',
      },
      {
        id: 'm5-em-q2',
        type: 'mcq',
        prompt:
          'Why do users with multiple devices (phone and laptop) generally prefer IMAP over POP3?',
        options: [
          'IMAP keeps messages and folder state synchronized on the server',
          'IMAP does not use TCP',
          'POP3 cannot carry text',
          'IMAP replaces DNS MX records',
        ],
        correctIndex: 0,
        explanation:
          'IMAP maintains server-side folders and read/unread flags so every device sees a consistent mailbox.',
      },
    ],
  },
  {
    id: 'm5-dns',
    moduleId: 'mod-5',
    order: 5,
    title: 'DNS',
    simulationId: 'sim-21',
    simulationStatus: 'included',
    summary:
      'Hierarchical domain name resolution—root, TLD, and authoritative servers, recursive vs iterative queries, and TTL caching.',
    notes: [
      'The Domain Name System (DNS) is a distributed, hierarchical directory that translates human-readable hostnames like www.example.edu into IP addresses. Rather than storing every name on one central machine, DNS delegates authority across Root servers, Top-Level Domain (TLD) servers (.com, .org, .in), and Authoritative name servers.',
      'When an application needs an IP, the host stub resolver sends a recursive query to a local DNS resolver (typically at the ISP or campus). If the answer is not cached, the local resolver performs iterative queries—asking a Root server for the TLD referral, the TLD server for the authoritative server, and finally the authoritative server for the record.',
      'DNS runs primarily over UDP port 53 for fast single-packet lookups (falling back to TCP for large responses). Resolvers cache records for the Time-To-Live (TTL) specified by the authoritative owner, slashing lookup latency and root-server load.',
    ],
    visual: {
      kind: 'diagram',
      caption: 'Iterative DNS resolution by a local resolver',
      steps: [
        'Client sends recursive query -> Local DNS resolver',
        'Cache miss -> Resolver asks Root server -> returns TLD referral',
        'Resolver asks TLD server -> returns Authoritative referral',
        'Resolver asks Authoritative server -> returns IP + TTL',
        'Resolver caches answer and replies to Client',
      ],
    },
    realWorldNote:
      'Every time you click a link, your browser checks OS and local resolver DNS caches first; a warm cache hit resolves in under a millisecond without touching root servers.',
    questions: [
      {
        id: 'm5-dns-q1',
        type: 'numeric',
        prompt: 'What well-known port number does DNS primarily use for queries over UDP and TCP?',
        expected: 53,
        tolerance: 0,
        explanation: 'DNS servers listen on port 53.',
      },
      {
        id: 'm5-dns-q2',
        type: 'mcq',
        prompt:
          'What controls how long a local DNS resolver may reuse a cached DNS record before querying again?',
        options: ['TCP Window Size', 'Record TTL (Time-To-Live)', 'IPv4 IHL', 'Ethernet MTU'],
        correctIndex: 1,
        explanation:
          'Each DNS resource record includes a TTL in seconds governing cache expiration.',
      },
    ],
  },
  {
    id: 'm5-telnet',
    moduleId: 'mod-5',
    order: 6,
    title: 'TELNET',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Remote terminal login over TCP using the Network Virtual Terminal (NVT) and why plaintext makes it insecure.',
    notes: [
      'TELNET (Terminal Network) is an early client-server protocol over TCP (port 23) that gives a user a command-line session on a remote host. To handle heterogeneous keyboards and terminals, TELNET defines a universal intermediate format called the Network Virtual Terminal (NVT).',
      'The TELNET client translates local keystrokes into NVT characters, and the server translates NVT into the format expected by the remote operating system. Endpoints can also negotiate options such as echo mode or terminal window size.',
      'Crucially, TELNET transmits every keystroke—including usernames and passwords—in unencrypted plaintext. Anyone sniffing traffic on the network can read credentials directly, so TELNET has been replaced by SSH for remote administration.',
    ],
    visual: null,
    realWorldNote: null,
    questions: [
      {
        id: 'm5-tel-q1',
        type: 'mcq',
        prompt: 'What problem does the Network Virtual Terminal (NVT) solve in TELNET?',
        options: [
          'Encrypting passwords with public-key cryptography',
          'Providing a common character encoding between different client and server terminal types',
          'Routing IP packets across Autonomous Systems',
          'Assigning dynamic IP addresses',
        ],
        correctIndex: 1,
        explanation:
          'NVT acts as a standard neutral representation so heterogeneous terminals can interoperate.',
      },
      {
        id: 'm5-tel-q2',
        type: 'mcq',
        prompt: 'Why is TELNET unsafe for remote logins over untrusted networks?',
        options: [
          'It runs over UDP and drops characters',
          'It sends all commands and passwords in unencrypted plaintext',
          'It only supports IPv6',
          'It disables TCP acknowledgments',
        ],
        correctIndex: 1,
        explanation:
          'TELNET provides no encryption or integrity protection, exposing credentials to passive eavesdroppers.',
      },
    ],
  },
  {
    id: 'm5-ssh',
    moduleId: 'mod-5',
    order: 7,
    title: 'SSH',
    simulationId: null,
    simulationStatus: 'later',
    summary:
      'Secure Shell—encrypted remote login over TCP port 22, host key verification, and secure port forwarding.',
    notes: [
      'Secure Shell (SSH) replaces TELNET and legacy remote commands with an encrypted, authenticated channel over TCP (default port 22). Before any user credentials are sent, the SSH transport layer verifies the server host key and runs a key-exchange protocol (such as Diffie-Hellman) to agree on a shared symmetric session key.',
      'Once the encrypted tunnel is established, SSH authenticates the user via password or—more securely—asymmetric public-key signatures where the client proves possession of a private key.',
      'Beyond interactive shells, SSH supports secure file copy (SCP/SFTP) and port forwarding (tunnelling), wrapping arbitrary TCP connections inside the encrypted SSH session.',
    ],
    visual: {
      kind: 'table',
      caption: 'TELNET vs SSH comparison',
      headers: ['Feature', 'TELNET', 'SSH'],
      rows: [
        ['Default TCP port', '23', '22'],
        ['Traffic confidentiality', 'Plaintext (unencrypted)', 'Encrypted session'],
        ['Server authentication', 'None', 'Host public key verification'],
        ['Extra capabilities', 'Remote terminal only', 'SFTP, SCP, port forwarding'],
      ],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'm5-ssh-q1',
        type: 'numeric',
        prompt: 'What is the default TCP port number for SSH?',
        expected: 22,
        tolerance: 0,
        explanation: 'SSH servers listen on TCP port 22 by default.',
      },
      {
        id: 'm5-ssh-q2',
        type: 'mcq',
        prompt: 'How does SSH protect credentials against eavesdropping compared to TELNET?',
        options: [
          'It uses NVT character mapping',
          'It negotiates an encrypted session using key exchange before authentication',
          'It sends passwords over UDP port 53',
          'It disables TCP sequence numbers',
        ],
        correctIndex: 1,
        explanation:
          'SSH establishes an encrypted and integrity-protected channel first, then authenticates the user inside that tunnel.',
      },
    ],
  },
];
