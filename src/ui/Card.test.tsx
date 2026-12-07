import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './Card.tsx';

describe('Card', () => {
  it('renders body content with optional header and footer', () => {
    render(
      <Card header={<h2>TCP Handshake</h2>} footer={<span>Module 4</span>}>
        <p>Three-way connection setup.</p>
      </Card>,
    );

    expect(screen.getByRole('heading', { name: 'TCP Handshake' })).toBeInTheDocument();
    expect(screen.getByText('Three-way connection setup.')).toBeInTheDocument();
    expect(screen.getByText('Module 4')).toBeInTheDocument();
  });
});
