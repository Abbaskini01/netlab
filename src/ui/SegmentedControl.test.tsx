import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SegmentedControl } from './SegmentedControl.tsx';

const OPTIONS = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'contrast', label: 'Contrast' },
] as const;

describe('SegmentedControl', () => {
  it('renders radiogroup and switches value on click and arrow keys', () => {
    const onChange = vi.fn();
    render(
      <SegmentedControl label="Theme" options={[...OPTIONS]} value="dark" onChange={onChange} />,
    );

    const group = screen.getByRole('radiogroup', { name: 'Theme' });
    expect(group).toBeInTheDocument();

    const darkRadio = screen.getByRole('radio', { name: 'Dark' });
    const lightRadio = screen.getByRole('radio', { name: 'Light' });
    expect(darkRadio).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(lightRadio);
    expect(onChange).toHaveBeenCalledWith('light');

    fireEvent.keyDown(darkRadio, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenCalledWith('light');
  });
});
