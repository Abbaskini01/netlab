import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ErrorBoundaryFallback } from './ErrorBoundaryFallback.tsx';

describe('ErrorBoundaryFallback', () => {
  it('renders alert message, retry action, and link back to lesson text', () => {
    const onRetry = vi.fn();
    render(
      <ErrorBoundaryFallback
        message="Simulation failed to render."
        onRetry={onRetry}
        backHref="/learn"
        backLabel="Back to lesson text"
      />,
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Simulation failed to render.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    const backLink = screen.getByRole('link', { name: 'Back to lesson text' });
    expect(backLink).toHaveAttribute('href', '/learn');
  });
});
