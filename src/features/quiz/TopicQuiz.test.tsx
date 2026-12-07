import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import type { TopicLesson } from '../../content/schema.ts';
import { progressStore } from '../../state/progressStore.ts';
import { TopicQuiz } from './TopicQuiz.tsx';

const SAMPLE_TOPIC: TopicLesson = {
  id: 'test-topic',
  moduleId: 'mod-1',
  order: 1,
  title: 'Test Topic',
  simulationId: null,
  simulationStatus: 'later',
  summary: 'Sample summary.',
  notes: ['Sample note.'],
  visual: null,
  realWorldNote: null,
  questions: [
    {
      id: 'q-mcq',
      type: 'mcq',
      prompt: 'Which protocol is connectionless?',
      options: ['TCP', 'UDP', 'SCTP'],
      correctIndex: 1,
      explanation: 'UDP sends independent datagrams without a handshake.',
    },
    {
      id: 'q-num',
      type: 'numeric',
      prompt: 'How many bytes are in a standard IPv4 header without options?',
      expected: 20,
      tolerance: 0,
      unit: 'bytes',
      explanation: 'A standard IPv4 header without options is 20 bytes.',
    },
  ],
};

describe('TopicQuiz', () => {
  beforeEach(() => {
    window.localStorage.clear();
    progressStore.getState().resetProgress();
  });

  it('renders MCQ and numeric questions with instant feedback and allows retrying', () => {
    render(<TopicQuiz topic={SAMPLE_TOPIC} />);

    // MCQ: wrong choice first
    const tcpRadio = screen.getByRole('radio', { name: 'TCP' });
    fireEvent.click(tcpRadio);
    expect(screen.getByText(/incorrect/i)).toBeInTheDocument();
    expect(
      screen.getByText('UDP sends independent datagrams without a handshake.'),
    ).toBeInTheDocument();
    expect(progressStore.getState().quizScores['test-topic']).toEqual({ correct: 0, total: 2 });
    expect(progressStore.getState().completedTopicIds).not.toContain('test-topic');

    // MCQ: retry with correct choice
    const udpRadio = screen.getByRole('radio', { name: 'UDP' });
    fireEvent.click(udpRadio);
    expect(screen.getByText(/^correct/i)).toBeInTheDocument();
    expect(progressStore.getState().quizScores['test-topic']).toEqual({ correct: 1, total: 2 });

    // Numeric: wrong answer first
    const numInput = screen.getByLabelText(
      /How many bytes are in a standard IPv4 header without options\?/i,
    );
    expect(screen.getByText('bytes')).toBeInTheDocument();
    fireEvent.change(numInput, { target: { value: '40' } });
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }));
    expect(screen.getByText(/incorrect/i)).toBeInTheDocument();
    expect(
      screen.getByText('A standard IPv4 header without options is 20 bytes.'),
    ).toBeInTheDocument();
    expect(progressStore.getState().quizScores['test-topic']).toEqual({ correct: 1, total: 2 });
    expect(progressStore.getState().completedTopicIds).not.toContain('test-topic');

    // Numeric: retry with correct answer -> auto-completes topic
    fireEvent.change(numInput, { target: { value: '20' } });
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }));
    expect(progressStore.getState().quizScores['test-topic']).toEqual({ correct: 2, total: 2 });
    expect(progressStore.getState().completedTopicIds).toContain('test-topic');

    // Retry with wrong answer later -> score updates, but topic stays completed
    fireEvent.click(tcpRadio);
    expect(progressStore.getState().quizScores['test-topic']).toEqual({ correct: 1, total: 2 });
    expect(progressStore.getState().completedTopicIds).toContain('test-topic');
  });
});
