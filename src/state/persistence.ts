export type ThemeName = 'dark' | 'light' | 'contrast';

export interface PersistedSettings {
  schemaVersion: 1;
  theme: ThemeName;
}

export interface PersistenceAdapter {
  loadRawSettings(): PersistedSettings | null;
  loadSettings(): PersistedSettings;
  saveSettings(settings: PersistedSettings): void;
}

export const SETTINGS_STORAGE_KEY = 'netlab:settings';

export const DEFAULT_SETTINGS: PersistedSettings = {
  schemaVersion: 1,
  theme: 'dark',
};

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
};
