import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button.tsx';

describe('Button', () => {
  it('renders accessible name and handles click', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Run simulation</Button>);

    const button = screen.getByRole('button', { name: 'Run simulation' });
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('supports disabled state and does not fire click', () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Step
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Step' });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('supports icon-only buttons with an accessible label and 44px touch target', () => {
    render(
      <Button iconOnly aria-label="Close panel">
        X
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Close panel' });
    expect(button.className).toContain('min-h-[44px]');
    expect(button.className).toContain('min-w-[44px]');
  });
});
