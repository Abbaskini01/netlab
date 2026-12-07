import { createStore } from 'zustand/vanilla';
import { useStore } from 'zustand';
import { localStoragePersistence, type PersistenceAdapter, type ThemeName } from './persistence.ts';

export interface SettingsState {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

export function applyThemeToDocument(theme: ThemeName): void {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = theme;
  }
}

export function resolveInitialTheme(
  persistence: PersistenceAdapter = localStoragePersistence,
): ThemeName {
  const persisted = persistence.loadRawSettings();
  if (persisted) {
    return persisted.theme;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return 'dark';
}

export function createSettingsStore(persistence: PersistenceAdapter = localStoragePersistence) {
  const initialTheme = resolveInitialTheme(persistence);
  applyThemeToDocument(initialTheme);

  return createStore<SettingsState>((set) => ({
    theme: initialTheme,
    setTheme: (theme) => {
      applyThemeToDocument(theme);
      persistence.saveSettings({ schemaVersion: 1, theme });
      set({ theme });
    },
  }));
}

export const settingsStore = createSettingsStore();

export function useSettingsStore<T>(selector: (state: SettingsState) => T): T {
  return useStore(settingsStore, selector);
}
