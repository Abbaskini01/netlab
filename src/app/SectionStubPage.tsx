import { EmptyState } from '../ui/EmptyState.tsx';

export interface SectionStubPageProps {
  title: string;
  subtitle: string;
  emptyTitle: string;
  emptyDescription: string;
}

export function SectionStubPage({
  title,
  subtitle,
  emptyTitle,
  emptyDescription,
}: SectionStubPageProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-text md:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-text-muted">{subtitle}</p>
      </div>
      <EmptyState title={emptyTitle} description={emptyDescription} />
    </div>
  );
}
