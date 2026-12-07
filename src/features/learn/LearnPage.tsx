import { Link } from 'react-router';
import { SYLLABUS_MODULES, SYLLABUS_TOPICS, getTopicsByModule } from '../../content/syllabus.ts';
import { useProgressStore } from '../../state/progressStore.ts';
import { Badge } from '../../ui/Badge.tsx';
import { Card } from '../../ui/Card.tsx';
import { ProgressBar } from '../../ui/ProgressBar.tsx';

export function LearnPage() {
  const completedTopicIds = useProgressStore((s) => s.completedTopicIds);
  const toggleTopicComplete = useProgressStore((s) => s.toggleTopicComplete);

  const completedSet = new Set(completedTopicIds);
  const overallPercent =
    SYLLABUS_TOPICS.length > 0 ? (completedSet.size / SYLLABUS_TOPICS.length) * 100 : 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text md:text-3xl">Learn</h1>
          <p className="mt-1 text-sm text-text-muted">
            Five-module VTU Computer Networks syllabus ({completedSet.size} of{' '}
            {SYLLABUS_TOPICS.length} topics complete).
          </p>
        </div>
        <ProgressBar label="Overall syllabus progress" value={overallPercent} showValue />
      </div>

      <div className="flex flex-col gap-6">
        {SYLLABUS_MODULES.map((mod) => {
          const topics = getTopicsByModule(mod.id);
          const moduleCompleted = topics.filter((t) => completedSet.has(t.id)).length;
          const modulePercent = topics.length > 0 ? (moduleCompleted / topics.length) * 100 : 0;

          return (
            <Card
              key={mod.id}
              header={
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-base font-semibold text-text">
                      Module {mod.number}: {mod.title}
                    </h2>
                    <span className="text-xs text-text-muted">
                      {moduleCompleted} / {topics.length} complete
                    </span>
                  </div>
                  <p className="text-xs font-normal text-text-muted">{mod.description}</p>
                  <ProgressBar
                    label={`Module ${mod.number}: ${mod.title} progress`}
                    value={modulePercent}
                  />
                </div>
              }
            >
              <ul className="divide-y divide-border-subtle">
                {topics.map((topic) => {
                  const isCompleted = completedSet.has(topic.id);
                  return (
                    <li
                      key={topic.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-1.5"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-2">
                        <label className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-control)] hover:bg-surface-raised">
                          <input
                            type="checkbox"
                            checked={isCompleted}
                            onChange={() => toggleTopicComplete(topic.id)}
                            aria-label={`Mark ${topic.title} complete`}
                            className="h-4 w-4 accent-accent"
                          />
                        </label>
                        <Link
                          to={`/learn/${topic.moduleId}/${topic.id}`}
                          className="inline-flex min-h-[44px] flex-1 items-center text-sm font-medium text-text hover:text-accent hover:underline"
                        >
                          {topic.title}
                        </Link>
                      </div>
                      <div className="shrink-0">
                        {topic.simulationStatus === 'included' && topic.simulationId ? (
                          <Badge tone="accent">{topic.simulationId.toUpperCase()}</Badge>
                        ) : (
                          <Badge tone="neutral">Coming later</Badge>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
