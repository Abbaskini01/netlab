import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Sheet } from './Sheet.tsx';

describe('Sheet', () => {
  it('renders title and children when open and calls onClose on Escape or close button', () => {
    const onClose = vi.fn();
    render(
      <Sheet open={true} onClose={onClose} title="Packet Inspector">
        <p>TCP SYN seq=1000</p>
      </Sheet>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Packet Inspector' });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('TCP SYN seq=1000')).toBeInTheDocument();

    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Close Packet Inspector' }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('does not render content when closed', () => {
    render(
      <Sheet open={false} onClose={() => undefined} title="Packet Inspector">
        <p>Hidden body</p>
      </Sheet>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
