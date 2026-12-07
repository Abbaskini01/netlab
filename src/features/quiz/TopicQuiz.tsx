import { useState, type FormEvent } from 'react';
import type { McqQuestion, NumericQuestion, TopicLesson } from '../../content/schema.ts';
import { useProgressStore } from '../../state/progressStore.ts';
import { Button } from '../../ui/Button.tsx';
import { Card } from '../../ui/Card.tsx';
import { gradeQuestion } from './gradeQuiz.ts';

export interface TopicQuizProps {
  topic: TopicLesson;
}

interface QuestionResult {
  correct: boolean;
  explanation: string;
}

export function TopicQuiz({ topic }: TopicQuizProps) {
  const recordQuizScore = useProgressStore((s) => s.recordQuizScore);
  const [mcqSelections, setMcqSelections] = useState<Record<string, number>>({});
  const [numericInputs, setNumericInputs] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, QuestionResult>>({});

  const updateResults = (questionId: string, result: QuestionResult) => {
    const nextResults = { ...results, [questionId]: result };
    setResults(nextResults);
    const correctCount = topic.questions.filter((q) => nextResults[q.id]?.correct === true).length;
    recordQuizScore(topic.id, correctCount, topic.questions.length);
  };

  const handleMcqSelect = (question: McqQuestion, optionIndex: number) => {
    setMcqSelections((prev) => ({ ...prev, [question.id]: optionIndex }));
    updateResults(question.id, gradeQuestion(question, optionIndex));
  };

  const handleNumericSubmit = (event: FormEvent, question: NumericQuestion) => {
    event.preventDefault();
    const raw = numericInputs[question.id] ?? '';
    updateResults(question.id, gradeQuestion(question, raw));
  };

  const checkedCount = Object.keys(results).length;
  const correctCount = topic.questions.filter((q) => results[q.id]?.correct === true).length;

  return (
    <section aria-labelledby="quiz-heading" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="quiz-heading" className="text-lg font-semibold text-text">
          Quick Check
        </h2>
        {checkedCount > 0 ? (
          <p className="text-sm font-medium text-text-muted">
            Score: {correctCount} / {topic.questions.length}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4">
        {topic.questions.map((question, index) => {
          const result = results[question.id];
          const inputId = `quiz-${topic.id}-${question.id}`;

          return (
            <Card key={question.id}>
              {question.type === 'mcq' ? (
                <fieldset className="flex flex-col gap-2">
                  <legend className="mb-2 text-sm font-medium text-text">
                    {index + 1}. {question.prompt}
                  </legend>
                  <div className="flex flex-col gap-2">
                    {question.options.map((option, optionIndex) => {
                      const isSelected = mcqSelections[question.id] === optionIndex;
                      return (
                        <label
                          key={optionIndex}
                          className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-[var(--radius-control)] border px-3 py-2 text-sm transition-colors duration-[var(--duration-micro)] ${
                            isSelected
                              ? 'border-accent bg-surface-raised text-text'
                              : 'border-border-subtle bg-surface text-text hover:bg-surface-raised'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`${topic.id}-${question.id}`}
                            checked={isSelected}
                            onChange={() => handleMcqSelect(question, optionIndex)}
                            className="h-4 w-4 accent-accent"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ) : (
                <form
                  onSubmit={(event) => handleNumericSubmit(event, question)}
                  className="flex flex-col gap-3"
                >
                  <label htmlFor={inputId} className="text-sm font-medium text-text">
                    {index + 1}. {question.prompt}
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      id={inputId}
                      type="text"
                      inputMode="decimal"
                      value={numericInputs[question.id] ?? ''}
                      onChange={(event) =>
                        setNumericInputs((prev) => ({
                          ...prev,
                          [question.id]: event.target.value,
                        }))
                      }
                      className="min-h-[44px] w-40 rounded-[var(--radius-control)] border border-border bg-surface-raised px-3 py-2 text-sm text-text"
                    />
                    {question.unit ? (
                      <span className="text-sm text-text-muted">{question.unit}</span>
                    ) : null}
                    <Button type="submit" variant="secondary">
                      Check answer
                    </Button>
                  </div>
                </form>
              )}

              {result ? (
                <div
                  role="status"
                  className={`mt-3 rounded-[var(--radius-control)] border px-3 py-2 text-sm ${
                    result.correct
                      ? 'border-success bg-surface-raised'
                      : 'border-danger bg-surface-raised'
                  }`}
                >
                  <p className={`font-medium ${result.correct ? 'text-success' : 'text-danger'}`}>
                    {result.correct ? 'Correct' : 'Incorrect — try again'}
                  </p>
                  <p className="mt-1 text-text-muted">{result.explanation}</p>
                </div>
              ) : null}
            </Card>
          );
        })}
      </div>
    </section>
  );
}
