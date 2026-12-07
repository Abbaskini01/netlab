export interface ProgressBarProps {
  label: string;
  value: number;
  showValue?: boolean;
  className?: string;
}

export function ProgressBar({ label, value, showValue = false, className = '' }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className={`flex flex-col gap-1.5 ${className}`.trim()}>
      {showValue ? (
        <div className="flex items-center justify-between text-xs text-text-muted">
          <span>{label}</span>
          <span className="font-mono">{clamped}%</span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2.5 w-full overflow-hidden rounded-[var(--radius-pill)] border border-border bg-surface-raised"
      >
        <div
          className="h-full rounded-[var(--radius-pill)] bg-accent transition-[width] duration-[var(--duration-panel)] ease-[var(--ease-standard)]"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
