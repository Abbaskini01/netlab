export type ModuleId = 'mod-1' | 'mod-2' | 'mod-3' | 'mod-4' | 'mod-5';

export type SimulationStatus = 'included' | 'later';

export type TopicVisual =
  | { kind: 'table'; caption: string; headers: string[]; rows: string[][] }
  | { kind: 'diagram'; caption: string; steps: string[] }
  | null;

export type McqQuestion = {
  id: string;
  type: 'mcq';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type NumericQuestion = {
  id: string;
  type: 'numeric';
  prompt: string;
  expected: number;
  tolerance: number;
  unit?: string;
  explanation: string;
};

export type QuizQuestion = McqQuestion | NumericQuestion;

export type TopicLesson = {
  id: string;
  moduleId: ModuleId;
  order: number;
  title: string;
  simulationId: string | null;
  simulationStatus: SimulationStatus;
  summary: string;
  notes: string[];
  visual: TopicVisual;
  realWorldNote: string | null;
  questions: QuizQuestion[];
};

export type SyllabusModule = {
  id: ModuleId;
  number: 1 | 2 | 3 | 4 | 5;
  title: string;
  description: string;
};

const VALID_MODULE_IDS = new Set<string>(['mod-1', 'mod-2', 'mod-3', 'mod-4', 'mod-5']);

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((item) => typeof item === 'string');
}

function isModuleId(v: unknown): v is ModuleId {
  return typeof v === 'string' && VALID_MODULE_IDS.has(v);
}

function isModuleNumber(v: unknown): v is 1 | 2 | 3 | 4 | 5 {
  return typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= 5;
}

function isTopicVisual(v: unknown): v is TopicVisual {
  if (v === null) {
    return true;
  }
  if (!isRecord(v) || typeof v['caption'] !== 'string') {
    return false;
  }
  if (v['kind'] === 'table') {
    return (
      isStringArray(v['headers']) &&
      Array.isArray(v['rows']) &&
      v['rows'].every((row) => isStringArray(row))
    );
  }
  if (v['kind'] === 'diagram') {
    return isStringArray(v['steps']);
  }
  return false;
}

function isQuizQuestion(v: unknown): v is QuizQuestion {
  if (
    !isRecord(v) ||
    typeof v['id'] !== 'string' ||
    typeof v['prompt'] !== 'string' ||
    typeof v['explanation'] !== 'string'
  ) {
    return false;
  }
  if (v['type'] === 'mcq') {
    return (
      isStringArray(v['options']) &&
      typeof v['correctIndex'] === 'number' &&
      Number.isFinite(v['correctIndex'])
    );
  }
  if (v['type'] === 'numeric') {
    return (
      typeof v['expected'] === 'number' &&
      Number.isFinite(v['expected']) &&
      typeof v['tolerance'] === 'number' &&
      Number.isFinite(v['tolerance']) &&
      v['tolerance'] >= 0 &&
      (v['unit'] === undefined || typeof v['unit'] === 'string')
    );
  }
  return false;
}

/**
 * Runtime type guard for a SyllabusModule object.
 */
export function isSyllabusModule(v: unknown): v is SyllabusModule {
  if (!isRecord(v)) {
    return false;
  }
  return (
    isModuleId(v['id']) &&
    isModuleNumber(v['number']) &&
    typeof v['title'] === 'string' &&
    typeof v['description'] === 'string'
  );
}

/**
 * Runtime type guard for a TopicLesson object.
 */
export function isTopicLesson(v: unknown): v is TopicLesson {
  if (!isRecord(v)) {
    return false;
  }
  const simStatus = v['simulationStatus'];
  return (
    typeof v['id'] === 'string' &&
    isModuleId(v['moduleId']) &&
    typeof v['order'] === 'number' &&
    Number.isFinite(v['order']) &&
    typeof v['title'] === 'string' &&
    (v['simulationId'] === null || typeof v['simulationId'] === 'string') &&
    (simStatus === 'included' || simStatus === 'later') &&
    typeof v['summary'] === 'string' &&
    isStringArray(v['notes']) &&
    isTopicVisual(v['visual']) &&
    (v['realWorldNote'] === null || typeof v['realWorldNote'] === 'string') &&
    Array.isArray(v['questions']) &&
    v['questions'].every((q) => isQuizQuestion(q))
  );
}

function validateTopicQuestions(topic: TopicLesson, errors: string[]): void {
  if (topic.questions.length < 2 || topic.questions.length > 4) {
    errors.push(
      `Topic "${topic.id}" must have 2-4 questions, found ${String(topic.questions.length)}.`,
    );
  }
  for (const question of topic.questions) {
    if (question.type === 'mcq') {
      const validIndex =
        Number.isInteger(question.correctIndex) &&
        question.correctIndex >= 0 &&
        question.correctIndex < question.options.length;
      if (!validIndex) {
        errors.push(
          `Topic "${topic.id}" MCQ "${question.id}" has out-of-range correctIndex ${String(question.correctIndex)}.`,
        );
      }
    }
  }
}

/**
 * Validates cross-entity invariants across syllabus modules and topic lessons.
 * Returns a list of human-readable error strings (empty when valid).
 */
export function validateSyllabusData(
  modules: readonly SyllabusModule[],
  topics: readonly TopicLesson[],
): string[] {
  const errors: string[] = [];

  if (modules.length !== 5) {
    errors.push(`Expected 5 modules, found ${String(modules.length)}.`);
  }

  const moduleIds = new Set<ModuleId>();
  for (const mod of modules) {
    if (!isModuleId(mod.id)) {
      errors.push(`Invalid module id "${String(mod.id)}".`);
    } else if (moduleIds.has(mod.id)) {
      errors.push(`Duplicate module id "${mod.id}".`);
    } else {
      moduleIds.add(mod.id);
    }
  }

  const topicIds = new Set<string>();
  for (const topic of topics) {
    if (topicIds.has(topic.id)) {
      errors.push(`Duplicate topic id "${topic.id}".`);
    } else {
      topicIds.add(topic.id);
    }

    if (!moduleIds.has(topic.moduleId)) {
      errors.push(`Topic "${topic.id}" references unknown moduleId "${String(topic.moduleId)}".`);
    }

    const hasSimulation = topic.simulationId !== null;
    const isIncluded = topic.simulationStatus === 'included';
    if (hasSimulation !== isIncluded) {
      errors.push(
        `Topic "${topic.id}" must have simulationStatus === 'included' iff simulationId !== null.`,
      );
    }

    validateTopicQuestions(topic, errors);
  }

  return errors;
}
