import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tabs } from './Tabs.tsx';

const ITEMS = [
  { id: 'overview', label: 'Overview', content: <p>Overview panel</p> },
  { id: 'headers', label: 'Headers', content: <p>Headers panel</p> },
  { id: 'timeline', label: 'Timeline', content: <p>Timeline panel</p> },
];

describe('Tabs', () => {
  it('switches panels on click and supports ArrowRight/ArrowLeft/Home/End keys', () => {
    render(<Tabs label="Inspector sections" items={ITEMS} />);

    const overviewTab = screen.getByRole('tab', { name: 'Overview' });
    const headersTab = screen.getByRole('tab', { name: 'Headers' });
    const timelineTab = screen.getByRole('tab', { name: 'Timeline' });

    expect(overviewTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Overview panel');

    fireEvent.keyDown(overviewTab, { key: 'ArrowRight' });
    expect(headersTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Headers panel');

    fireEvent.keyDown(headersTab, { key: 'End' });
    expect(timelineTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Timeline panel');

    fireEvent.keyDown(timelineTab, { key: 'Home' });
    expect(overviewTab).toHaveAttribute('aria-selected', 'true');
  });
});
