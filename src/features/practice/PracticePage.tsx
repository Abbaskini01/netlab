import { useState } from 'react';
import type { ModuleId } from '../../content/schema.ts';
import { SYLLABUS_MODULES, getTopicById, getTopicsByModule } from '../../content/syllabus.ts';
import { Card } from '../../ui/Card.tsx';
import { TopicQuiz } from '../quiz/TopicQuiz.tsx';

export function PracticePage() {
  const initialModuleId: ModuleId = SYLLABUS_MODULES[0]?.id ?? 'mod-1';
  const initialTopics = getTopicsByModule(initialModuleId);

  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId>(initialModuleId);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopics[0]?.id ?? '');

  const moduleTopics = getTopicsByModule(selectedModuleId);
  const selectedTopic = getTopicById(selectedTopicId) ?? moduleTopics[0];

  const handleModuleChange = (nextModuleId: ModuleId) => {
    setSelectedModuleId(nextModuleId);
    const nextTopics = getTopicsByModule(nextModuleId);
    setSelectedTopicId(nextTopics[0]?.id ?? '');
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-text md:text-3xl">Practice</h1>
        <p className="mt-1 text-sm text-text-muted">
          Choose a module and topic to practice multiple-choice and numeric questions with instant
          explanations.
        </p>
      </div>

      <Card>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="practice-module-select" className="text-sm font-medium text-text">
              Module
            </label>
            <select
              id="practice-module-select"
              value={selectedModuleId}
              onChange={(event) => handleModuleChange(event.target.value as ModuleId)}
              className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-border bg-surface-raised px-3 py-2 text-sm text-text"
            >
              {SYLLABUS_MODULES.map((mod) => (
                <option key={mod.id} value={mod.id}>
                  Module {mod.number}: {mod.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="practice-topic-select" className="text-sm font-medium text-text">
              Topic
            </label>
            <select
              id="practice-topic-select"
              value={selectedTopic?.id ?? ''}
              onChange={(event) => setSelectedTopicId(event.target.value)}
              className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-border bg-surface-raised px-3 py-2 text-sm text-text"
            >
              {moduleTopics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {selectedTopic ? <TopicQuiz key={selectedTopic.id} topic={selectedTopic} /> : null}
    </div>
  );
}
