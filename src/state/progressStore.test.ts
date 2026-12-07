import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_PROGRESS,
  PROGRESS_STORAGE_KEY,
  type PersistedProgress,
  type PersistenceAdapter,
  DEFAULT_SETTINGS,
} from './persistence.ts';
import { createProgressStore } from './progressStore.ts';

function createMemoryPersistence(initial: PersistedProgress = DEFAULT_PROGRESS): {
  adapter: PersistenceAdapter;
  saveProgressSpy: ReturnType<typeof vi.fn>;
} {
  let storedProgress: PersistedProgress = {
    schemaVersion: 1,
    completedTopicIds: [...initial.completedTopicIds],
    quizScores: { ...initial.quizScores },
  };
  const saveProgressSpy = vi.fn((next: PersistedProgress) => {
    storedProgress = next;
  });

  const adapter: PersistenceAdapter = {
    loadRawSettings: () => null,
    loadSettings: () => DEFAULT_SETTINGS,
    saveSettings: () => {},
    loadProgress: () => storedProgress,
    saveProgress: saveProgressSpy,
  };

  return { adapter, saveProgressSpy };
}

describe('progressStore', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('initializes from persisted progress and toggles topic completion', () => {
    const { adapter, saveProgressSpy } = createMemoryPersistence({
      schemaVersion: 1,
      completedTopicIds: ['m1-t1'],
      quizScores: {},
    });
    const store = createProgressStore(adapter);

    expect(store.getState().completedTopicIds).toEqual(['m1-t1']);

    store.getState().toggleTopicComplete('m1-t2');
    expect(store.getState().completedTopicIds).toEqual(['m1-t1', 'm1-t2']);
    expect(saveProgressSpy).toHaveBeenLastCalledWith({
      schemaVersion: 1,
      completedTopicIds: ['m1-t1', 'm1-t2'],
      quizScores: {},
    });

    store.getState().toggleTopicComplete('m1-t1');
    expect(store.getState().completedTopicIds).toEqual(['m1-t2']);
  });

  it('marks a topic complete idempotently without duplicating ids', () => {
    const { adapter } = createMemoryPersistence();
    const store = createProgressStore(adapter);

    store.getState().markTopicComplete('m1-t1');
    store.getState().markTopicComplete('m1-t1');

    expect(store.getState().completedTopicIds).toEqual(['m1-t1']);
  });

  it('records quiz scores, auto-completes on perfect score, and never auto-uncompletes on lower retry', () => {
    const { adapter } = createMemoryPersistence();
    const store = createProgressStore(adapter);

    store.getState().recordQuizScore('m1-t1', 1, 3);
    expect(store.getState().quizScores['m1-t1']).toEqual({ correct: 1, total: 3 });
    expect(store.getState().completedTopicIds).toEqual([]);

    store.getState().recordQuizScore('m1-t1', 3, 3);
    expect(store.getState().quizScores['m1-t1']).toEqual({ correct: 3, total: 3 });
    expect(store.getState().completedTopicIds).toEqual(['m1-t1']);

    store.getState().recordQuizScore('m1-t1', 1, 3);
    expect(store.getState().quizScores['m1-t1']).toEqual({ correct: 1, total: 3 });
    expect(store.getState().completedTopicIds).toEqual(['m1-t1']);
  });

  it('does not auto-complete when total is zero', () => {
    const { adapter } = createMemoryPersistence();
    const store = createProgressStore(adapter);

    store.getState().recordQuizScore('m1-t1', 0, 0);
    expect(store.getState().completedTopicIds).toEqual([]);
  });

  it('resets progress to defaults and persists via localStoragePersistence', () => {
    const store = createProgressStore();
    store.getState().markTopicComplete('m1-t1');
    store.getState().recordQuizScore('m1-t2', 2, 2);

    expect(window.localStorage.getItem(PROGRESS_STORAGE_KEY)).toContain('m1-t1');

    store.getState().resetProgress();
    expect(store.getState().completedTopicIds).toEqual([]);
    expect(store.getState().quizScores).toEqual({});
    expect(JSON.parse(window.localStorage.getItem(PROGRESS_STORAGE_KEY) ?? '{}')).toEqual(
      DEFAULT_PROGRESS,
    );
  });
});
