import { Link, useParams } from 'react-router';
import { getModuleById, getTopicById } from '../../content/syllabus.ts';
import { useProgressStore } from '../../state/progressStore.ts';
import { Badge } from '../../ui/Badge.tsx';
import { Button } from '../../ui/Button.tsx';
import { Card } from '../../ui/Card.tsx';
import { EmptyState } from '../../ui/EmptyState.tsx';
import { TopicQuiz } from '../quiz/TopicQuiz.tsx';

export function TopicLessonPage() {
  const { module: moduleParam, topic: topicParam } = useParams();
  const completedTopicIds = useProgressStore((s) => s.completedTopicIds);
  const toggleTopicComplete = useProgressStore((s) => s.toggleTopicComplete);

  const mod = moduleParam ? getModuleById(moduleParam) : undefined;
  const topic = topicParam ? getTopicById(topicParam) : undefined;

  if (!mod || !topic || topic.moduleId !== mod.id) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-2xl font-bold tracking-tight text-text md:text-3xl">Topic not found</h1>
        <EmptyState
          title="We could not find that syllabus topic"
          description="Check the URL or return to the Learn checklist to pick a topic."
          action={
            <Link
              to="/learn"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-control)] border border-border bg-surface px-4 py-2 text-sm font-medium text-text hover:bg-surface-raised"
            >
              Back to Learn
            </Link>
          }
        />
      </div>
    );
  }

  const isCompleted = completedTopicIds.includes(topic.id);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link
          to="/learn"
          className="inline-flex min-h-[44px] w-fit items-center text-sm font-medium text-accent hover:underline"
        >
          ← Back to Learn
        </Link>
        <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
          Module {mod.number}: {mod.title}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-text md:text-3xl">{topic.title}</h1>
          <Button
            variant={isCompleted ? 'primary' : 'secondary'}
            aria-pressed={isCompleted}
            onClick={() => toggleTopicComplete(topic.id)}
          >
            {isCompleted ? 'Completed' : 'Mark topic complete'}
          </Button>
        </div>
      </div>

      <Card>
        {topic.simulationStatus === 'included' && topic.simulationId ? (
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/labs"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-control)] hover:opacity-90"
            >
              <Badge tone="accent">{topic.simulationId.toUpperCase()} — coming in Phases 3–4</Badge>
            </Link>
            <span className="text-sm text-text-muted">
              Interactive lab for this topic opens in Labs.
            </span>
          </div>
        ) : (
          <p className="text-sm text-text-muted">
            Interactive simulation coming in a later update.
          </p>
        )}
      </Card>

      <Card header={<h2 className="text-base font-semibold text-text">Lesson Notes</h2>}>
        <p className="text-sm font-medium text-text">{topic.summary}</p>
        <div className="mt-4 flex flex-col gap-3">
          {topic.notes.map((paragraph, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </Card>

      {topic.visual ? (
        <Card
          header={<h2 className="text-base font-semibold text-text">{topic.visual.caption}</h2>}
        >
          {topic.visual.kind === 'table' ? (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">{topic.visual.caption}</caption>
                <thead>
                  <tr className="border-b border-border">
                    {topic.visual.headers.map((header) => (
                      <th key={header} scope="col" className="px-3 py-2 font-semibold text-text">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {topic.visual.rows.map((row, rowIdx) => (
                    <tr key={rowIdx}>
                      {row.map((cell, cellIdx) => (
                        <td key={cellIdx} className="px-3 py-2 text-text-muted">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <ol className="flex list-inside list-decimal flex-col gap-2 text-sm text-text-muted">
              {topic.visual.steps.map((step, stepIdx) => (
                <li key={stepIdx} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          )}
        </Card>
      ) : null}

      {topic.realWorldNote ? (
        <Card header={<h2 className="text-base font-semibold text-text">In the Real World</h2>}>
          <p className="text-sm leading-relaxed text-text-muted">{topic.realWorldNote}</p>
        </Card>
      ) : null}

      <TopicQuiz key={topic.id} topic={topic} />
    </div>
  );
}
