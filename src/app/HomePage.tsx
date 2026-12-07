import { Badge } from '../ui/Badge.tsx';
import { Card } from '../ui/Card.tsx';
import { ProgressBar } from '../ui/ProgressBar.tsx';

interface PlaceholderModule {
  id: number;
  title: string;
  topicsCount: number;
  progressPercent: number;
}

const PLACEHOLDER_MODULES: readonly PlaceholderModule[] = [
  {
    id: 1,
    title: 'Module 1 — Introduction & Network Models',
    topicsCount: 10,
    progressPercent: 20,
  },
  { id: 2, title: 'Module 2 — Data Link Layer', topicsCount: 12, progressPercent: 15 },
  { id: 3, title: 'Module 3 — Network Layer', topicsCount: 13, progressPercent: 10 },
  { id: 4, title: 'Module 4 — Transport Layer', topicsCount: 8, progressPercent: 25 },
  { id: 5, title: 'Module 5 — Application Layer', topicsCount: 7, progressPercent: 0 },
];

export function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-text md:text-3xl">Dashboard</h1>
          <Badge tone="warning">Placeholder data</Badge>
        </div>
        <p className="text-sm text-text-muted">
          Don&apos;t memorize the network. Run it. Module cards and progress bars below show
          placeholder data until Phase 2 connects the syllabus checklist.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {PLACEHOLDER_MODULES.map((mod) => (
          <Card
            key={mod.id}
            header={
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-text">{mod.title}</h2>
                <Badge tone="neutral">Placeholder data</Badge>
              </div>
            }
            footer={<span>{mod.topicsCount} syllabus topics (placeholder)</span>}
          >
            <ProgressBar
              label={`Module ${mod.id} placeholder progress`}
              value={mod.progressPercent}
              showValue
            />
          </Card>
        ))}
      </div>
    </div>
  );
}
