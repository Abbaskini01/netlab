export type ThemeName = 'dark' | 'light' | 'contrast';

export interface PersistedSettings {
  schemaVersion: 1;
  theme: ThemeName;
}

export interface PersistedProgress {
  schemaVersion: 1;
  completedTopicIds: string[];
  quizScores: Record<string, { correct: number; total: number }>;
}

export interface PersistenceAdapter {
  loadRawSettings(): PersistedSettings | null;
  loadSettings(): PersistedSettings;
  saveSettings(settings: PersistedSettings): void;
  loadProgress(): PersistedProgress;
  saveProgress(progress: PersistedProgress): void;
}

export const SETTINGS_STORAGE_KEY = 'netlab:settings';
export const PROGRESS_STORAGE_KEY = 'netlab:progress';

export const DEFAULT_SETTINGS: PersistedSettings = {
  schemaVersion: 1,
  theme: 'dark',
};

export const DEFAULT_PROGRESS: PersistedProgress = {
  schemaVersion: 1,
  completedTopicIds: [],
  quizScores: {},
};

function createEmptyProgress(): PersistedProgress {
  return {
    schemaVersion: 1,
    completedTopicIds: [],
    quizScores: {},
  };
}

export function isThemeName(value: unknown): value is ThemeName {
  return value === 'dark' || value === 'light' || value === 'contrast';
}

/**
 * Parses and validates raw JSON settings from untrusted storage.
 * Falls back to DEFAULT_SETTINGS if malformed or on an unsupported schemaVersion.
 */
export function parsePersistedSettings(raw: string | null): PersistedSettings {
  return parsePersistedSettingsOrNull(raw) ?? DEFAULT_SETTINGS;
}

export function parsePersistedSettingsOrNull(raw: string | null): PersistedSettings | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return null;
    }
    const record = parsed as Record<string, unknown>;
    if (record['schemaVersion'] !== 1 || !isThemeName(record['theme'])) {
      return null;
    }
    return {
      schemaVersion: 1,
      theme: record['theme'],
    };
  } catch {
    return null;
  }
}

function sanitizeCompletedTopicIds(rawIds: unknown): string[] {
  if (!Array.isArray(rawIds)) {
    return [];
  }
  const seen = new Set<string>();
  for (const item of rawIds) {
    if (typeof item === 'string') {
      seen.add(item);
    }
  }
  return [...seen];
}

function sanitizeQuizScores(
  rawScores: unknown,
): Record<string, { correct: number; total: number }> {
  if (typeof rawScores !== 'object' || rawScores === null || Array.isArray(rawScores)) {
    return {};
  }
  const result: Record<string, { correct: number; total: number }> = {};
  for (const [topicId, entry] of Object.entries(rawScores as Record<string, unknown>)) {
    if (typeof entry !== 'object' || entry === null || Array.isArray(entry)) {
      continue;
    }
    const scoreRecord = entry as Record<string, unknown>;
    const correct = scoreRecord['correct'];
    const total = scoreRecord['total'];
    if (
      typeof correct === 'number' &&
      typeof total === 'number' &&
      Number.isInteger(correct) &&
      Number.isInteger(total) &&
      correct >= 0 &&
      total >= 0 &&
      correct <= total
    ) {
      result[topicId] = { correct, total };
    }
  }
  return result;
}

/**
 * Parses and validates raw JSON progress from untrusted storage.
 * Falls back to empty defaults on malformed JSON, unsupported schemaVersion, or invalid entries.
 */
export function parsePersistedProgress(raw: string | null): PersistedProgress {
  if (!raw) {
    return createEmptyProgress();
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return createEmptyProgress();
    }
    const record = parsed as Record<string, unknown>;
    if (record['schemaVersion'] !== 1) {
      return createEmptyProgress();
    }
    return {
      schemaVersion: 1,
      completedTopicIds: sanitizeCompletedTopicIds(record['completedTopicIds']),
      quizScores: sanitizeQuizScores(record['quizScores']),
    };
  } catch {
    return createEmptyProgress();
  }
}

export const localStoragePersistence: PersistenceAdapter = {
  loadRawSettings(): PersistedSettings | null {
    try {
      return parsePersistedSettingsOrNull(window.localStorage.getItem(SETTINGS_STORAGE_KEY));
    } catch {
      return null;
    }
  },
  loadSettings(): PersistedSettings {
    return this.loadRawSettings() ?? DEFAULT_SETTINGS;
  },
  saveSettings(settings: PersistedSettings): void {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota / privacy-mode write errors
    }
  },
  loadProgress(): PersistedProgress {
    try {
      return parsePersistedProgress(window.localStorage.getItem(PROGRESS_STORAGE_KEY));
    } catch {
      return createEmptyProgress();
    }
  },
  saveProgress(progress: PersistedProgress): void {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota / privacy-mode write errors
    }
  },
};
