import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './Badge.tsx';

describe('Badge', () => {
  it('renders fidelity text and layer label', () => {
    render(
      <div>
        <Badge tone="success">Faithful</Badge>
        <Badge layer={4}>L4 Transport</Badge>
      </div>,
    );

    expect(screen.getByText('Faithful')).toBeInTheDocument();
    expect(screen.getByText('L4 Transport')).toBeInTheDocument();
  });
});
