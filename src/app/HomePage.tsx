import { Link } from 'react-router';
import { SYLLABUS_MODULES, SYLLABUS_TOPICS, getTopicsByModule } from '../content/syllabus.ts';
import { useProgressStore } from '../state/progressStore.ts';
import { Card } from '../ui/Card.tsx';
import { ProgressBar } from '../ui/ProgressBar.tsx';

export function HomePage() {
  const completedTopicIds = useProgressStore((s) => s.completedTopicIds);
  const completedSet = new Set(completedTopicIds);
  const totalCompleted = SYLLABUS_TOPICS.filter((topic) => completedSet.has(topic.id)).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight text-text md:text-3xl">Dashboard</h1>
        <p className="text-sm text-text-muted">
          Don&apos;t memorize the network. Run it. {totalCompleted} of {SYLLABUS_TOPICS.length}{' '}
          topics completed across five VTU Computer Networks modules.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {SYLLABUS_MODULES.map((mod) => {
          const topics = getTopicsByModule(mod.id);
          const completedCount = topics.filter((topic) => completedSet.has(topic.id)).length;
          const percent = topics.length > 0 ? (completedCount / topics.length) * 100 : 0;

          return (
            <Card
              key={mod.id}
              header={
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-text">
                    Module {mod.number} — {mod.title}
                  </h2>
                </div>
              }
              footer={
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span>
                    {completedCount} / {topics.length} topics completed
                  </span>
                  <Link
                    to="/learn"
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-accent hover:underline"
                  >
                    Open syllabus
                  </Link>
                </div>
              }
            >
              <ProgressBar label={`${mod.title} progress`} value={percent} showValue />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
