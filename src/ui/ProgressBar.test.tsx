import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressBar } from './ProgressBar.tsx';

describe('ProgressBar', () => {
  it('exposes accessible progressbar attributes and clamps out-of-range values', () => {
    render(<ProgressBar label="Module 1 progress" value={140} />);

    const bar = screen.getByRole('progressbar', { name: 'Module 1 progress' });
    expect(bar).toHaveAttribute('aria-valuenow', '100');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });
});
