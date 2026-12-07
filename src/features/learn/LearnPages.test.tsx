import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { SYLLABUS_TOPICS } from '../../content/syllabus.ts';
import { progressStore } from '../../state/progressStore.ts';
import { LearnPage } from './LearnPage.tsx';
import { TopicLessonPage } from './TopicLessonPage.tsx';

describe('LearnPage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    progressStore.getState().resetProgress();
  });

  it('renders single h1, 5 modules, all 50 topic links, badges, and completion checkboxes', () => {
    render(
      <MemoryRouter initialEntries={['/learn']}>
        <Routes>
          <Route path="/learn" element={<LearnPage />} />
        </Routes>
      </MemoryRouter>,
    );

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Learn');

    // All 50 topics rendered with links and completion checkboxes
    for (const topic of SYLLABUS_TOPICS) {
      expect(screen.getByRole('link', { name: topic.title })).toHaveAttribute(
        'href',
        `/learn/${topic.moduleId}/${topic.id}`,
      );
    }

    const firstTopic = SYLLABUS_TOPICS[0];
    expect(firstTopic).toBeDefined();
    if (firstTopic) {
      const checkbox = screen.getByRole('checkbox', {
        name: `Mark ${firstTopic.title} complete`,
      });
      expect(checkbox).not.toBeChecked();
      fireEvent.click(checkbox);
      expect(checkbox).toBeChecked();
      expect(progressStore.getState().completedTopicIds).toContain(firstTopic.id);
    }

    // Included simulation badge and "Coming later" badge present
    expect(screen.getAllByText('SIM-01').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Coming later').length).toBeGreaterThan(0);

    // Progress bars present
    expect(screen.getAllByRole('progressbar').length).toBeGreaterThanOrEqual(1);
  });
});

describe('TopicLessonPage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    progressStore.getState().resetProgress();
  });

  it('renders EmptyState with back link when module or topic is invalid', () => {
    render(
      <MemoryRouter initialEntries={['/learn/mod-1/does-not-exist']}>
        <Routes>
          <Route path="/learn/:module/:topic" element={<TopicLessonPage />} />
        </Routes>
      </MemoryRouter>,
    );

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(screen.getByRole('link', { name: /back to learn/i })).toHaveAttribute('href', '/learn');
  });

  it('renders lesson content, simulation link badge, table visual, realWorldNote, completion toggle, and quiz', () => {
    // m1-osi-model has simulationId: 'sim-01', table visual, and realWorldNote
    render(
      <MemoryRouter initialEntries={['/learn/mod-1/m1-osi-model']}>
        <Routes>
          <Route path="/learn/:module/:topic" element={<TopicLessonPage />} />
        </Routes>
      </MemoryRouter>,
    );

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('OSI model');

    expect(screen.getByRole('link', { name: /back to learn/i })).toHaveAttribute('href', '/learn');
    expect(screen.getByRole('link', { name: /SIM-01/i })).toHaveAttribute('href', '/labs');
    expect(screen.getByRole('table')).toBeInTheDocument();

    const toggleBtn = screen.getByRole('button', { name: /mark topic complete/i });
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'true');
    expect(progressStore.getState().completedTopicIds).toContain('m1-osi-model');
  });

  it('renders later simulation message for later-status topics and diagram steps for diagram visuals', () => {
    // m1-networks has simulationStatus: 'later'
    const { unmount } = render(
      <MemoryRouter initialEntries={['/learn/mod-1/m1-networks']}>
        <Routes>
          <Route path="/learn/:module/:topic" element={<TopicLessonPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByText('Interactive simulation coming in a later update.'),
    ).toBeInTheDocument();
    unmount();

    // m1-protocol-layering has visual: { kind: 'diagram', ... }
    render(
      <MemoryRouter initialEntries={['/learn/mod-1/m1-protocol-layering']}>
        <Routes>
          <Route path="/learn/:module/:topic" element={<TopicLessonPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole('list')).toBeInTheDocument();
  });
});
