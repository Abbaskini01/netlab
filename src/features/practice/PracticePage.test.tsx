import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { SYLLABUS_MODULES, getTopicsByModule } from '../../content/syllabus.ts';
import { progressStore } from '../../state/progressStore.ts';
import { PracticePage } from './PracticePage.tsx';

describe('PracticePage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    progressStore.getState().resetProgress();
  });

  it('renders single h1, accessible module and topic selectors, and switches quizzes', () => {
    render(<PracticePage />);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Practice');

    const moduleSelect = screen.getByLabelText(/module/i);
    const topicSelect = screen.getByLabelText(/topic/i);

    const mod1Topics = getTopicsByModule('mod-1');
    expect(moduleSelect).toHaveValue('mod-1');
    expect(topicSelect).toHaveValue(mod1Topics[0]?.id);

    // First topic's first question is rendered
    if (mod1Topics[0]?.questions[0]) {
      const prompt = mod1Topics[0].questions[0].prompt;
      expect(screen.getByText((text) => text.includes(prompt))).toBeInTheDocument();
    }

    // Switch to Module 2
    const mod2 = SYLLABUS_MODULES[1];
    const mod2Topics = getTopicsByModule('mod-2');
    expect(mod2).toBeDefined();
    fireEvent.change(moduleSelect, { target: { value: 'mod-2' } });
    expect(topicSelect).toHaveValue(mod2Topics[0]?.id);
    if (mod2Topics[0]?.questions[0]) {
      const prompt = mod2Topics[0].questions[0].prompt;
      expect(screen.getByText((text) => text.includes(prompt))).toBeInTheDocument();
    }

    // Switch to second topic in Module 2
    const secondMod2Topic = mod2Topics[1];
    if (secondMod2Topic?.questions[0]) {
      fireEvent.change(topicSelect, { target: { value: secondMod2Topic.id } });
      const prompt = secondMod2Topic.questions[0].prompt;
      expect(screen.getByText((text) => text.includes(prompt))).toBeInTheDocument();
    }
  });
});
