import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  iconOnly?: boolean;
  active?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-contrast border-transparent hover:opacity-90',
  secondary: 'bg-surface text-text border-border hover:bg-surface-raised',
  ghost: 'bg-transparent text-text border-transparent hover:bg-surface',
  danger: 'bg-surface text-danger border-danger hover:bg-surface-raised',
};

export function Button({
  variant = 'secondary',
  iconOnly = false,
  active = false,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const sizeClasses = iconOnly ? 'min-h-[44px] min-w-[44px] p-2' : 'min-h-[44px] px-4 py-2';
  const activeClasses = active ? 'ring-2 ring-focus-ring' : '';

  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-control)] border text-sm font-medium transition-opacity duration-[var(--duration-micro)] ease-[var(--ease-standard)] disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${sizeClasses} ${activeClasses} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
