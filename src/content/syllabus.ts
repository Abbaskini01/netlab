import type { ModuleId, SyllabusModule, TopicLesson } from './schema';
import { MODULE_1_TOPICS } from './module1';
import { MODULE_2_TOPICS } from './module2';
import { MODULE_3_TOPICS } from './module3';
import { MODULE_4_TOPICS } from './module4';
import { MODULE_5_TOPICS } from './module5';

export const SYLLABUS_MODULES: readonly SyllabusModule[] = [
  {
    id: 'mod-1',
    number: 1,
    title: 'Introduction and Network Models',
    description:
      'Foundations of data communications, network topologies, TCP/IP and OSI layering, physical media, and packet switching.',
  },
  {
    id: 'mod-2',
    number: 2,
    title: 'Data Link Layer',
    description:
      'Error detection and correction, framing, flow and ARQ error control, medium access protocols, checksums, and PPP.',
  },
  {
    id: 'mod-3',
    number: 3,
    title: 'Network Layer',
    description:
      'IPv4 and IPv6 addressing and datagrams, forwarding vs routing, DVR/LSR/PVR algorithms, and RIP, OSPF, BGP, and multicast.',
  },
  {
    id: 'mod-4',
    number: 4,
    title: 'Transport Layer',
    description:
      'Port multiplexing, UDP, TCP byte-stream services, segment headers, connection lifecycle, and flow, error, and congestion control.',
  },
  {
    id: 'mod-5',
    number: 5,
    title: 'Application Layer',
    description:
      'Client-server sockets, HTTP and the Web, FTP, electronic mail (SMTP/POP3/IMAP), DNS resolution, TELNET, and SSH.',
  },
];

export const SYLLABUS_TOPICS: readonly TopicLesson[] = [
  ...MODULE_1_TOPICS,
  ...MODULE_2_TOPICS,
  ...MODULE_3_TOPICS,
  ...MODULE_4_TOPICS,
  ...MODULE_5_TOPICS,
];

/**
 * Finds a syllabus module by its string ID.
 */
export function getModuleById(id: string): SyllabusModule | undefined {
  return SYLLABUS_MODULES.find((mod) => mod.id === id);
}

/**
 * Returns all topics belonging to a given module in order.
 */
export function getTopicsByModule(moduleId: ModuleId): readonly TopicLesson[] {
  return SYLLABUS_TOPICS.filter((topic) => topic.moduleId === moduleId);
}

/**
 * Finds a topic lesson by its unique slug ID.
 */
export function getTopicById(topicId: string): TopicLesson | undefined {
  return SYLLABUS_TOPICS.find((topic) => topic.id === topicId);
}
