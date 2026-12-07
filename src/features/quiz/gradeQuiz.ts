import type { QuizQuestion } from '../../content/schema.ts';

function parseMcqIndex(answer: number | string): number | null {
  if (typeof answer === 'number') {
    return Number.isInteger(answer) ? answer : null;
  }
  const trimmed = answer.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  return Number(trimmed);
}

function parseNumericAnswer(answer: number | string): number | null {
  if (typeof answer === 'number') {
    return Number.isFinite(answer) ? answer : null;
  }
  const trimmed = answer.trim();
  if (trimmed.length === 0) {
    return null;
  }
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Grades a single MCQ or numeric quiz question against the user's answer.
 */
export function gradeQuestion(
  question: QuizQuestion,
  answer: number | string,
): { correct: boolean; explanation: string } {
  if (question.type === 'mcq') {
    const index = parseMcqIndex(answer);
    const correct =
      index !== null &&
      index >= 0 &&
      index < question.options.length &&
      index === question.correctIndex;
    return {
      correct,
      explanation: question.explanation,
    };
  }

  const parsed = parseNumericAnswer(answer);
  const epsilon =
    parsed !== null && question.tolerance > 0
      ? 1e-12 * Math.max(1, Math.abs(parsed), Math.abs(question.expected))
      : 0;
  const correct =
    parsed !== null && Math.abs(parsed - question.expected) <= question.tolerance + epsilon;
  return {
    correct,
    explanation: question.explanation,
  };
}
