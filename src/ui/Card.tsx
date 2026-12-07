import type { ReactNode } from 'react';

export interface CardProps {
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Card({ header, footer, className = '', children }: CardProps) {
  return (
    <section
      className={`rounded-[var(--radius-card)] border border-border bg-surface text-text ${className}`.trim()}
      style={{ borderWidth: 'var(--border-width)' }}
    >
      {header ? (
        <div className="border-b border-border-subtle px-4 py-3 font-medium">{header}</div>
      ) : null}
      <div className="p-4">{children}</div>
      {footer ? (
        <div className="border-t border-border-subtle px-4 py-3 text-sm text-text-muted">
          {footer}
        </div>
      ) : null}
    </section>
  );
}
