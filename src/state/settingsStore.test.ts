import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SETTINGS_STORAGE_KEY } from './persistence.ts';
import { createSettingsStore, resolveInitialTheme } from './settingsStore.ts';

describe('settingsStore', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('resolves initial theme from persisted setting before system preference', () => {
    window.localStorage.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify({ schemaVersion: 1, theme: 'contrast' }),
    );
    expect(resolveInitialTheme()).toBe('contrast');
  });

  it('falls back to prefers-color-scheme when no setting is persisted', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('light'),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );

    expect(resolveInitialTheme()).toBe('light');
    vi.unstubAllGlobals();
  });

  it('updates data-theme on html and persists when setTheme is called', () => {
    const store = createSettingsStore();
    store.getState().setTheme('light');

    expect(store.getState().theme).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem(SETTINGS_STORAGE_KEY)).toContain('"light"');
  });
});
