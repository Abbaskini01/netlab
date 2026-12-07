import { createStore } from 'zustand/vanilla';
import { useStore } from 'zustand';
import {
  localStoragePersistence,
  type PersistedProgress,
  type PersistenceAdapter,
} from './persistence.ts';

export interface ProgressState {
  completedTopicIds: string[];
  quizScores: Record<string, { correct: number; total: number }>;
  toggleTopicComplete: (topicId: string) => void;
  markTopicComplete: (topicId: string) => void;
  recordQuizScore: (topicId: string, correct: number, total: number) => void;
  resetProgress: () => void;
}

export function createProgressStore(persistence: PersistenceAdapter = localStoragePersistence) {
  const initial = persistence.loadProgress();

  const persist = (state: Pick<PersistedProgress, 'completedTopicIds' | 'quizScores'>) => {
    persistence.saveProgress({
      schemaVersion: 1,
      completedTopicIds: state.completedTopicIds,
      quizScores: state.quizScores,
    });
  };

  return createStore<ProgressState>((set, get) => ({
    completedTopicIds: initial.completedTopicIds,
    quizScores: initial.quizScores,
    toggleTopicComplete: (topicId) => {
      const { completedTopicIds, quizScores } = get();
      const nextCompleted = completedTopicIds.includes(topicId)
        ? completedTopicIds.filter((id) => id !== topicId)
        : [...completedTopicIds, topicId];
      persist({ completedTopicIds: nextCompleted, quizScores });
      set({ completedTopicIds: nextCompleted });
    },
    markTopicComplete: (topicId) => {
      const { completedTopicIds, quizScores } = get();
      if (completedTopicIds.includes(topicId)) {
        return;
      }
      const nextCompleted = [...completedTopicIds, topicId];
      persist({ completedTopicIds: nextCompleted, quizScores });
      set({ completedTopicIds: nextCompleted });
    },
    recordQuizScore: (topicId, correct, total) => {
      const { completedTopicIds, quizScores } = get();
      const nextQuizScores = {
        ...quizScores,
        [topicId]: { correct, total },
      };
      const shouldAutoComplete =
        total > 0 && correct === total && !completedTopicIds.includes(topicId);
      const nextCompleted = shouldAutoComplete
        ? [...completedTopicIds, topicId]
        : completedTopicIds;
      persist({ completedTopicIds: nextCompleted, quizScores: nextQuizScores });
      set({ completedTopicIds: nextCompleted, quizScores: nextQuizScores });
    },
    resetProgress: () => {
      const nextCompleted: string[] = [];
      const nextQuizScores: Record<string, { correct: number; total: number }> = {};
      persist({ completedTopicIds: nextCompleted, quizScores: nextQuizScores });
      set({ completedTopicIds: nextCompleted, quizScores: nextQuizScores });
    },
  }));
}

export const progressStore = createProgressStore();

export function useProgressStore<T>(selector: (state: ProgressState) => T): T {
  return useStore(progressStore, selector);
}
