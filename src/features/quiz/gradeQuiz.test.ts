import { describe, expect, it } from 'vitest';
import type { McqQuestion, NumericQuestion } from '../../content/schema.ts';
import { gradeQuestion } from './gradeQuiz.ts';

const mcq: McqQuestion = {
  id: 'mcq-1',
  type: 'mcq',
  prompt: 'Which protocol is connectionless?',
  options: ['TCP', 'UDP', 'SCTP'],
  correctIndex: 1,
  explanation: 'UDP is connectionless and does not perform a handshake.',
};

const exactNumeric: NumericQuestion = {
  id: 'num-1',
  type: 'numeric',
  prompt: 'How many bits are in an IPv4 address?',
  expected: 32,
  tolerance: 0,
  unit: 'bits',
  explanation: 'An IPv4 address is 32 bits long.',
};

const floatNumeric: NumericQuestion = {
  id: 'num-2',
  type: 'numeric',
  prompt: 'Compute throughput efficiency.',
  expected: 0.75,
  tolerance: 0.01,
  explanation: 'Efficiency is 0.75.',
};

describe('gradeQuestion', () => {
  it('grades MCQ answers given as number or integer string', () => {
    expect(gradeQuestion(mcq, 1)).toEqual({
      correct: true,
      explanation: mcq.explanation,
    });
    expect(gradeQuestion(mcq, '1')).toEqual({
      correct: true,
      explanation: mcq.explanation,
    });
    expect(gradeQuestion(mcq, ' 1 ')).toEqual({
      correct: true,
      explanation: mcq.explanation,
    });
    expect(gradeQuestion(mcq, 0)).toEqual({
      correct: false,
      explanation: mcq.explanation,
    });
    expect(gradeQuestion(mcq, '1.5')).toEqual({
      correct: false,
      explanation: mcq.explanation,
    });
    expect(gradeQuestion(mcq, '')).toEqual({
      correct: false,
      explanation: mcq.explanation,
    });
  });

  it('grades exact numeric answers and rejects blank, NaN, or non-finite inputs', () => {
    expect(gradeQuestion(exactNumeric, 32)).toEqual({
      correct: true,
      explanation: exactNumeric.explanation,
    });
    expect(gradeQuestion(exactNumeric, ' 32 ')).toEqual({
      correct: true,
      explanation: exactNumeric.explanation,
    });
    expect(gradeQuestion(exactNumeric, 31)).toEqual({
      correct: false,
      explanation: exactNumeric.explanation,
    });
    expect(gradeQuestion(exactNumeric, '')).toEqual({
      correct: false,
      explanation: exactNumeric.explanation,
    });
    expect(gradeQuestion(exactNumeric, '   ')).toEqual({
      correct: false,
      explanation: exactNumeric.explanation,
    });
    expect(gradeQuestion(exactNumeric, 'abc')).toEqual({
      correct: false,
      explanation: exactNumeric.explanation,
    });
    expect(gradeQuestion(exactNumeric, Number.NaN)).toEqual({
      correct: false,
      explanation: exactNumeric.explanation,
    });
    expect(gradeQuestion(exactNumeric, Number.POSITIVE_INFINITY)).toEqual({
      correct: false,
      explanation: exactNumeric.explanation,
    });
  });

  it('grades numeric answers within tolerance inclusively', () => {
    expect(gradeQuestion(floatNumeric, '0.76')).toEqual({
      correct: true,
      explanation: floatNumeric.explanation,
    });
    expect(gradeQuestion(floatNumeric, 0.74)).toEqual({
      correct: true,
      explanation: floatNumeric.explanation,
    });
    expect(gradeQuestion(floatNumeric, '0.77')).toEqual({
      correct: false,
      explanation: floatNumeric.explanation,
    });
  });
});
