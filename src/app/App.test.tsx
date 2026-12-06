import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App.tsx';

describe('App', () => {
  it('renders the placeholder landing heading inside main', () => {
    render(<App />);

    const main = screen.getByRole('main');
    expect(main).toBeInTheDocument();

    const heading = screen.getByRole('heading', {
      level: 1,
      name: /don't memorize the network\. run it\./i,
    });
    expect(heading).toBeInTheDocument();
  });
});
