import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_PROGRESS,
  DEFAULT_SETTINGS,
  PROGRESS_STORAGE_KEY,
  SETTINGS_STORAGE_KEY,
  localStoragePersistence,
  parsePersistedProgress,
  parsePersistedSettings,
} from './persistence.ts';

describe('persistence', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns default settings when storage is empty', () => {
    expect(localStoragePersistence.loadSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it('saves and loads valid theme settings', () => {
    localStoragePersistence.saveSettings({ schemaVersion: 1, theme: 'contrast' });
    expect(localStoragePersistence.loadSettings()).toEqual({
      schemaVersion: 1,
      theme: 'contrast',
    });
  });

  it('falls back to defaults when stored JSON is malformed or has an unknown theme', () => {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, '{not-valid-json');
    expect(localStoragePersistence.loadSettings()).toEqual(DEFAULT_SETTINGS);

    window.localStorage.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify({ schemaVersion: 1, theme: 'neon' }),
    );
    expect(localStoragePersistence.loadSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it('migrates or resets an unsupported schemaVersion safely', () => {
    expect(parsePersistedSettings(JSON.stringify({ schemaVersion: 99, theme: 'light' }))).toEqual(
      DEFAULT_SETTINGS,
    );
  });

  it('returns default progress when storage is empty', () => {
    expect(localStoragePersistence.loadProgress()).toEqual(DEFAULT_PROGRESS);
  });

  it('saves and loads valid progress', () => {
    const progress = {
      schemaVersion: 1 as const,
      completedTopicIds: ['m1-protocol-layering', 'm2-framing'],
      quizScores: {
        'm1-protocol-layering': { correct: 3, total: 3 },
      },
    };
    localStoragePersistence.saveProgress(progress);
    expect(localStoragePersistence.loadProgress()).toEqual(progress);
  });

  it('falls back to default progress on malformed JSON or unsupported schemaVersion', () => {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, '{not-valid-json');
    expect(localStoragePersistence.loadProgress()).toEqual(DEFAULT_PROGRESS);

    expect(
      parsePersistedProgress(
        JSON.stringify({
          schemaVersion: 2,
          completedTopicIds: ['m1-protocol-layering'],
          quizScores: {},
        }),
      ),
    ).toEqual(DEFAULT_PROGRESS);
  });

  it('sanitizes non-array completedTopicIds and invalid quizScores entries', () => {
    expect(
      parsePersistedProgress(
        JSON.stringify({
          schemaVersion: 1,
          completedTopicIds: 'm1-protocol-layering',
          quizScores: 'invalid',
        }),
      ),
    ).toEqual(DEFAULT_PROGRESS);

    expect(
      parsePersistedProgress(
        JSON.stringify({
          schemaVersion: 1,
          completedTopicIds: ['m1-t1', 42, 'm1-t1', 'm1-t2'],
          quizScores: {
            'm1-t1': { correct: 2, total: 3 },
            badType: { correct: '2', total: 3 },
            negative: { correct: -1, total: 3 },
            overflow: { correct: 4, total: 3 },
            nullEntry: null,
          },
        }),
      ),
    ).toEqual({
      schemaVersion: 1,
      completedTopicIds: ['m1-t1', 'm1-t2'],
      quizScores: {
        'm1-t1': { correct: 2, total: 3 },
      },
    });
  });
});
