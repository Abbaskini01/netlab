import { describe, expect, it } from 'vitest';
import {
  isSyllabusModule,
  isTopicLesson,
  validateSyllabusData,
  type SyllabusModule,
  type TopicLesson,
} from './schema.ts';

function makeModules(): SyllabusModule[] {
  return [
    { id: 'mod-1', number: 1, title: 'Module 1', description: 'Intro and physical layer' },
    { id: 'mod-2', number: 2, title: 'Module 2', description: 'Data link layer' },
    { id: 'mod-3', number: 3, title: 'Module 3', description: 'Network layer' },
    { id: 'mod-4', number: 4, title: 'Module 4', description: 'Transport layer' },
    { id: 'mod-5', number: 5, title: 'Module 5', description: 'Application layer' },
  ];
}

function makeTopic(overrides: Partial<TopicLesson> = {}): TopicLesson {
  return {
    id: 'm1-protocol-layering',
    moduleId: 'mod-1',
    order: 1,
    title: 'Protocol Layering',
    simulationId: null,
    simulationStatus: 'later',
    summary: 'How layered architectures divide network responsibilities.',
    notes: ['Each layer offers services to the layer above it.'],
    visual: {
      kind: 'diagram',
      caption: 'Layered stack',
      steps: ['Application', 'Transport', 'Network', 'Data Link', 'Physical'],
    },
    realWorldNote: null,
    questions: [
      {
        id: 'q1',
        type: 'mcq',
        prompt: 'Which layer sits directly above the Data Link layer?',
        options: ['Physical', 'Network', 'Transport'],
        correctIndex: 1,
        explanation: 'The Network layer sits directly above the Data Link layer.',
      },
      {
        id: 'q2',
        type: 'numeric',
        prompt: 'How many layers are in the OSI reference model?',
        expected: 7,
        tolerance: 0,
        unit: 'layers',
        explanation: 'The OSI model defines 7 layers.',
      },
    ],
    ...overrides,
  };
}

describe('schema type guards', () => {
  it('validates a correct SyllabusModule', () => {
    const mod = makeModules()[0];
    expect(isSyllabusModule(mod)).toBe(true);
  });

  it('rejects invalid SyllabusModule values', () => {
    expect(isSyllabusModule(null)).toBe(false);
    expect(isSyllabusModule({ id: 'mod-9', number: 1, title: 'A', description: 'B' })).toBe(false);
    expect(isSyllabusModule({ id: 'mod-1', number: 6, title: 'A', description: 'B' })).toBe(false);
    expect(isSyllabusModule({ id: 'mod-1', number: 1, title: 123, description: 'B' })).toBe(false);
  });

  it('validates TopicLesson with table, diagram, and null visuals', () => {
    expect(isTopicLesson(makeTopic())).toBe(true);
    expect(
      isTopicLesson(
        makeTopic({
          visual: {
            kind: 'table',
            caption: 'OSI Layers',
            headers: ['Layer', 'PDU'],
            rows: [['Network', 'Packet']],
          },
        }),
      ),
    ).toBe(true);
    expect(isTopicLesson(makeTopic({ visual: null }))).toBe(true);
  });

  it('rejects malformed TopicLesson values', () => {
    expect(isTopicLesson(null)).toBe(false);
    expect(isTopicLesson({ ...makeTopic(), moduleId: 'mod-99' })).toBe(false);
    expect(isTopicLesson({ ...makeTopic(), simulationStatus: 'unknown' })).toBe(false);
    expect(
      isTopicLesson({
        ...makeTopic(),
        visual: { kind: 'chart', caption: 'Bad', steps: [] },
      }),
    ).toBe(false);
    expect(
      isTopicLesson({
        ...makeTopic(),
        questions: [{ id: 'q1', type: 'mcq', prompt: 'P', options: [1, 2], correctIndex: 0 }],
      }),
    ).toBe(false);
  });
});

describe('validateSyllabusData', () => {
  it('returns no errors for valid 5-module syllabus data', () => {
    const modules = makeModules();
    const topics = [
      makeTopic({ id: 'm1-t1', moduleId: 'mod-1' }),
      makeTopic({
        id: 'm2-t1',
        moduleId: 'mod-2',
        simulationId: 'sim-05',
        simulationStatus: 'included',
        realWorldNote: 'Ethernet uses CRC-32 for frame error detection.',
      }),
    ];
    expect(validateSyllabusData(modules, topics)).toEqual([]);
  });

  it('reports module count and duplicate module id errors', () => {
    const modules = makeModules().slice(0, 4);
    expect(validateSyllabusData(modules, []).length).toBeGreaterThan(0);

    const dupModules = makeModules();
    const first = dupModules[0];
    if (!first) {
      throw new Error('Expected first module');
    }
    dupModules[4] = { ...first };
    expect(validateSyllabusData(dupModules, []).some((e) => e.includes('mod-1'))).toBe(true);
  });

  it('reports duplicate topic ids and invalid moduleId references', () => {
    const modules = makeModules();
    const topics = [
      makeTopic({ id: 'dup-topic', moduleId: 'mod-1' }),
      makeTopic({ id: 'dup-topic', moduleId: 'mod-2' }),
      makeTopic({ id: 'bad-mod-topic', moduleId: 'mod-9' as SyllabusModule['id'] }),
    ];
    const errors = validateSyllabusData(modules, topics);
    expect(errors.some((e) => e.includes('dup-topic'))).toBe(true);
    expect(errors.some((e) => e.includes('bad-mod-topic'))).toBe(true);
  });

  it('enforces 2-4 questions per topic and valid MCQ correctIndex', () => {
    const modules = makeModules();
    const [q1, q2] = makeTopic().questions;
    if (!q1 || !q2) {
      throw new Error('Expected 2 base questions');
    }
    const oneQ = makeTopic({ id: 'too-few', questions: [q1] });
    const fiveQ = makeTopic({
      id: 'too-many',
      questions: [q1, q2, q1, q2, q1],
    });
    const badIndex = makeTopic({
      id: 'bad-idx',
      questions: [
        {
          id: 'q1',
          type: 'mcq',
          prompt: 'Q',
          options: ['A', 'B'],
          correctIndex: 5,
          explanation: 'E',
        },
        q2,
      ],
    });

    const errors = validateSyllabusData(modules, [oneQ, fiveQ, badIndex]);
    expect(errors.some((e) => e.includes('too-few'))).toBe(true);
    expect(errors.some((e) => e.includes('too-many'))).toBe(true);
    expect(errors.some((e) => e.includes('bad-idx'))).toBe(true);
  });

  it('enforces simulationStatus === "included" iff simulationId !== null', () => {
    const modules = makeModules();
    const mismatchIncluded = makeTopic({
      id: 'mismatch-1',
      simulationStatus: 'included',
      simulationId: null,
    });
    const mismatchLater = makeTopic({
      id: 'mismatch-2',
      simulationStatus: 'later',
      simulationId: 'sim-01',
    });

    const errors = validateSyllabusData(modules, [mismatchIncluded, mismatchLater]);
    expect(errors.some((e) => e.includes('mismatch-1'))).toBe(true);
    expect(errors.some((e) => e.includes('mismatch-2'))).toBe(true);
  });
});
