import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyState } from './EmptyState.tsx';
import { Button } from './Button.tsx';

describe('EmptyState', () => {
  it('renders title, description, and optional action', () => {
    render(
      <EmptyState
        title="No events recorded"
        description="Press Play or Step to run the simulation."
        action={<Button>Run simulation</Button>}
      />,
    );

    expect(screen.getByRole('heading', { name: 'No events recorded' })).toBeInTheDocument();
    expect(screen.getByText('Press Play or Step to run the simulation.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Run simulation' })).toBeInTheDocument();
  });
});
