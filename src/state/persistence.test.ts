import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_SETTINGS,
  SETTINGS_STORAGE_KEY,
  localStoragePersistence,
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
});
