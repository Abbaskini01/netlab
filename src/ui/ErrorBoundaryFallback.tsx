import { Button } from './Button.tsx';

export interface ErrorBoundaryFallbackProps {
  message: string;
  onRetry?: () => void;
  backHref?: string;
  backLabel?: string;
}

export function ErrorBoundaryFallback({
  message,
  onRetry,
  backHref = '/learn',
  backLabel = 'Back to lesson text',
}: ErrorBoundaryFallbackProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-4 rounded-[var(--radius-card)] border border-danger bg-surface p-6 text-text"
    >
      <div>
        <h2 className="text-base font-semibold text-danger">Something went wrong</h2>
        <p className="mt-1 text-sm text-text-muted">{message}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {onRetry ? (
          <Button variant="secondary" onClick={onRetry}>
            Try again
          </Button>
        ) : null}
        <a
          href={backHref}
          className="inline-flex min-h-[44px] items-center rounded-[var(--radius-control)] px-3 text-sm font-medium text-accent underline underline-offset-4"
        >
          {backLabel}
        </a>
      </div>
    </div>
  );
}
