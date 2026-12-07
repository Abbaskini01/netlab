import { describe, expect, it } from 'vitest';
import { isSyllabusModule, isTopicLesson, validateSyllabusData } from './schema';
import {
  SYLLABUS_MODULES,
  SYLLABUS_TOPICS,
  getModuleById,
  getTopicById,
  getTopicsByModule,
} from './syllabus';

const EXPECTED_TITLES: Record<'mod-1' | 'mod-2' | 'mod-3' | 'mod-4' | 'mod-5', readonly string[]> =
  {
    'mod-1': [
      'Data communications',
      'Networks',
      'Network types (LAN, MAN, WAN)',
      'Protocol layering',
      'TCP/IP protocol suite',
      'OSI model',
      'Introduction to physical layer',
      'Guided media',
      'Unguided media and wireless transmission',
      'Packet switching and its types',
    ],
    'mod-2': [
      'Error detection and correction (introduction)',
      'Block coding',
      'Cyclic codes',
      'Framing',
      'Flow control',
      'Error control',
      'Connectionless and connection-oriented communication',
      'Data link layer protocols and HDLC',
      'Random access',
      'Controlled access',
      'Checksum',
      'Point-to-Point Protocol',
    ],
    'mod-3': [
      'Network layer services',
      'Packet switching (network layer)',
      'IPv4 address',
      'IPv4 datagram',
      'IPv6 datagram',
      'Introduction to routing algorithms',
      'Distance Vector Routing (DVR)',
      'Link State Routing (LSR)',
      'Path Vector Routing (PVR)',
      'RIP',
      'OSPF',
      'BGP',
      'Multicast routing, MOSPF',
    ],
    'mod-4': [
      'Introduction and transport layer protocols',
      'UDP',
      'TCP services and features',
      'TCP segments',
      'TCP connections',
      'TCP flow control',
      'TCP error control',
      'TCP congestion control',
    ],
    'mod-5': [
      'Introduction and client-server programming',
      'World Wide Web and HTTP',
      'FTP',
      'Electronic mail',
      'DNS',
      'TELNET',
      'SSH',
    ],
  };

const BASIC_V1_SIM_IDS = [
  'sim-01',
  'sim-05',
  'sim-07',
  'sim-10',
  'sim-13',
  'sim-14',
  'sim-18',
  'sim-21',
] as const;

function countWords(paragraphs: readonly string[]): number {
  return paragraphs
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

describe('syllabus content', () => {
  it('defines 5 modules (mod-1..mod-5) passing runtime guards', () => {
    expect(SYLLABUS_MODULES).toHaveLength(5);
    expect(SYLLABUS_MODULES.map((m) => m.id)).toEqual([
      'mod-1',
      'mod-2',
      'mod-3',
      'mod-4',
      'mod-5',
    ]);
    for (const mod of SYLLABUS_MODULES) {
      expect(isSyllabusModule(mod)).toBe(true);
    }
  });

  it('defines all 50 topics (10+12+13+8+7) with unique ids and passes validateSyllabusData', () => {
    expect(SYLLABUS_TOPICS).toHaveLength(50);
    expect(validateSyllabusData(SYLLABUS_MODULES, SYLLABUS_TOPICS)).toEqual([]);

    const ids = new Set(SYLLABUS_TOPICS.map((t) => t.id));
    expect(ids.size).toBe(50);

    for (const topic of SYLLABUS_TOPICS) {
      expect(isTopicLesson(topic)).toBe(true);
    }

    for (const [moduleId, expectedTitles] of Object.entries(EXPECTED_TITLES) as Array<
      [keyof typeof EXPECTED_TITLES, readonly string[]]
    >) {
      const modTopics = getTopicsByModule(moduleId);
      expect(modTopics.map((t) => t.title)).toEqual(expectedTitles);
      expect(modTopics.map((t) => t.order)).toEqual(expectedTitles.map((_, idx) => idx + 1));
    }
  });

  it('links only and all 8 Basic v1 simulationIds with realWorldNote when included', () => {
    const allowedSet = new Set<string>(BASIC_V1_SIM_IDS);
    const seenSimIds = new Set<string>();

    for (const topic of SYLLABUS_TOPICS) {
      if (topic.simulationStatus === 'included') {
        expect(topic.simulationId).not.toBeNull();
        expect(allowedSet.has(topic.simulationId as string)).toBe(true);
        seenSimIds.add(topic.simulationId as string);
        expect(typeof topic.realWorldNote).toBe('string');
        expect((topic.realWorldNote ?? '').trim().length).toBeGreaterThan(20);
      } else {
        expect(topic.simulationId).toBeNull();
      }
    }

    for (const simId of BASIC_V1_SIM_IDS) {
      expect(seenSimIds.has(simId)).toBe(true);
    }
  });

  it('gives every topic 2..4 questions, non-empty notes (~80-250 words), and visuals across modules', () => {
    for (const topic of SYLLABUS_TOPICS) {
      expect(topic.summary.trim().length).toBeGreaterThan(0);
      expect(topic.notes.length).toBeGreaterThan(0);
      for (const paragraph of topic.notes) {
        expect(paragraph.trim().length).toBeGreaterThan(0);
      }
      const words = countWords(topic.notes);
      expect(words, `Word count for ${topic.id} was ${String(words)}`).toBeGreaterThanOrEqual(80);
      expect(words, `Word count for ${topic.id} was ${String(words)}`).toBeLessThanOrEqual(250);
      expect(topic.questions.length).toBeGreaterThanOrEqual(2);
      expect(topic.questions.length).toBeLessThanOrEqual(4);
    }

    for (const mod of SYLLABUS_MODULES) {
      const modTopics = getTopicsByModule(mod.id);
      const hasVisual = modTopics.some((t) => t.visual !== null);
      expect(hasVisual, `Module ${mod.id} should have at least one visual`).toBe(true);
    }
  });

  it('provides working lookup helpers for valid and missing IDs', () => {
    const mod1 = getModuleById('mod-1');
    expect(mod1?.number).toBe(1);
    expect(getModuleById('mod-99')).toBeUndefined();

    expect(getTopicsByModule('mod-1')).toHaveLength(10);
    expect(getTopicsByModule('mod-2')).toHaveLength(12);
    expect(getTopicsByModule('mod-3')).toHaveLength(13);
    expect(getTopicsByModule('mod-4')).toHaveLength(8);
    expect(getTopicsByModule('mod-5')).toHaveLength(7);

    const firstTopic = SYLLABUS_TOPICS[0];
    if (!firstTopic) {
      throw new Error('Expected SYLLABUS_TOPICS[0] to be defined');
    }
    expect(getTopicById(firstTopic.id)).toEqual(firstTopic);
    expect(getTopicById('missing-topic-id')).toBeUndefined();
  });
});
