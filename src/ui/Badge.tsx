import type { ReactNode } from 'react';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
export type OsiLayerNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface BadgeProps {
  tone?: BadgeTone;
  layer?: OsiLayerNumber;
  className?: string;
  children: ReactNode;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'border-border bg-surface-raised text-text-muted',
  accent: 'border-accent bg-surface-raised text-accent',
  success: 'border-success bg-surface-raised text-success',
  warning: 'border-warning bg-surface-raised text-warning',
  danger: 'border-danger bg-surface-raised text-danger',
};

const LAYER_VAR: Record<OsiLayerNumber, string> = {
  1: 'var(--layer-1)',
  2: 'var(--layer-2)',
  3: 'var(--layer-3)',
  4: 'var(--layer-4)',
  5: 'var(--layer-5)',
  6: 'var(--layer-6)',
  7: 'var(--layer-7)',
};

export function Badge({ tone = 'neutral', layer, className = '', children }: BadgeProps) {
  if (layer !== undefined) {
    const colorVar = LAYER_VAR[layer];
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border bg-surface-raised px-2.5 py-0.5 text-xs font-medium ${className}`.trim()}
        style={{ borderColor: colorVar, color: colorVar }}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border px-2.5 py-0.5 text-xs font-medium ${TONE_CLASSES[tone]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
