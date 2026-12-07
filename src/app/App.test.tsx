import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { progressStore } from '../state/progressStore.ts';
import { App } from './App.tsx';

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    progressStore.getState().resetProgress();
    window.history.pushState({}, '', '/');
  });

  it('renders header, nav, main landmarks and a single h1 on Home with live 0% module progress', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(/dashboard/i);

    expect(screen.queryByText(/placeholder/i)).not.toBeInTheDocument();
    expect(screen.getByText(/0 of 50 topics completed/i)).toBeInTheDocument();

    const progressBars = screen.getAllByRole('progressbar');
    expect(progressBars).toHaveLength(5);
    for (const bar of progressBars) {
      expect(bar).toHaveAttribute('aria-valuenow', '0');
    }
  });

  it('updates Module 1 progress on Home when a topic is marked complete', () => {
    render(<App />);

    act(() => {
      progressStore.getState().markTopicComplete('m1-data-communications');
    });

    expect(screen.getByText(/1 of 50 topics completed/i)).toBeInTheDocument();
    const mod1Bar = screen.getByRole('progressbar', {
      name: /introduction and network models progress/i,
    });
    expect(mod1Bar).toHaveAttribute('aria-valuenow', '10');
  });

  it('marks the active route with aria-current="page" and navigates across all 5 routes', () => {
    render(<App />);

    const routes = [
      { label: 'Learn', heading: /learn/i },
      { label: 'Labs', heading: /labs/i },
      { label: 'Real World', heading: /real world/i },
      { label: 'Practice', heading: /practice/i },
      { label: 'Home', heading: /dashboard/i },
    ];

    for (const route of routes) {
      const link = screen.getAllByRole('link', { name: route.label })[0];
      expect(link).toBeDefined();
      if (link) {
        fireEvent.click(link);
        expect(link).toHaveAttribute('aria-current', 'page');
      }
      const h1 = screen.getByRole('heading', { level: 1 });
      expect(h1).toHaveTextContent(route.heading);
    }
  });

  it('switches themes via the header SegmentedControl', () => {
    render(<App />);

    const lightRadio = screen.getByRole('radio', { name: 'Light' });
    fireEvent.click(lightRadio);

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(lightRadio).toHaveAttribute('aria-checked', 'true');
  });

  it('navigates from /learn to a topic lesson page at /learn/:module/:topic', () => {
    window.history.pushState({}, '', '/learn');
    render(<App />);

    const topicLink = screen.getByRole('link', { name: 'Data communications' });
    fireEvent.click(topicLink);

    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('Data communications');
    expect(screen.getByRole('link', { name: /back to learn/i })).toHaveAttribute('href', '/learn');
  });
});
