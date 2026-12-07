import { useState, type ReactNode } from 'react';
import { NavLink } from 'react-router';
import type { ThemeName } from '../state/persistence.ts';
import { useSettingsStore } from '../state/settingsStore.ts';
import { Button } from '../ui/Button.tsx';
import { SegmentedControl } from '../ui/SegmentedControl.tsx';
import { Sheet } from '../ui/Sheet.tsx';
import { HomeIcon, LabsIcon, LearnIcon, PracticeIcon, RealWorldIcon } from './NavIcons.tsx';

interface NavDestination {
  to: string;
  label: string;
  end?: boolean;
  icon: ReactNode;
}

const NAV_ITEMS: readonly NavDestination[] = [
  { to: '/', label: 'Home', end: true, icon: <HomeIcon /> },
  { to: '/learn', label: 'Learn', icon: <LearnIcon /> },
  { to: '/labs', label: 'Labs', icon: <LabsIcon /> },
  { to: '/real-world', label: 'Real World', icon: <RealWorldIcon /> },
  { to: '/practice', label: 'Practice', icon: <PracticeIcon /> },
];

const THEME_OPTIONS = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'contrast', label: 'Contrast' },
] as const satisfies readonly { value: ThemeName; label: string }[];

export interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <header className="sticky top-0 z-20 border-b border-border-subtle bg-surface px-4 py-2">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-base font-bold tracking-tight text-text">NetLab</span>
            <Button variant="ghost" onClick={() => setAboutOpen(true)} aria-label="About NetLab">
              About
            </Button>
          </div>

          <SegmentedControl
            label="Theme"
            options={THEME_OPTIONS}
            value={theme}
            onChange={setTheme}
          />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col md:flex-row">
        <nav
          aria-label="Primary"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-surface pb-[env(safe-area-inset-bottom)] md:static md:w-56 md:shrink-0 md:border-t-0 md:border-r md:bg-bg md:p-3 md:pb-3"
        >
          <ul className="grid grid-cols-5 md:flex md:flex-col md:gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex min-h-[44px] flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium transition-colors duration-[var(--duration-micro)] ease-[var(--ease-standard)] md:flex-row md:justify-start md:gap-3 md:rounded-[var(--radius-control)] md:px-3 md:text-sm ${
                      isActive
                        ? 'text-accent md:bg-surface md:text-text'
                        : 'text-text-muted hover:text-text'
                    }`
                  }
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <main className="flex-1 px-4 py-6 pb-24 md:px-8 md:py-8 md:pb-8">{children}</main>
      </div>

      <Sheet open={aboutOpen} onClose={() => setAboutOpen(false)} title="About NetLab">
        <div className="flex flex-col gap-3 text-sm text-text-muted">
          <p>
            NetLab is a deterministic, offline-capable Computer Networks lab built around the
            5-module VTU syllabus.
          </p>
          <p>
            You are viewing the Phase 1 Basic v1 shell. Interactive lessons, quizzes, and protocol
            simulations will be added in Phases 2–4.
          </p>
          <div className="pt-2">
            <Button variant="primary" onClick={() => setAboutOpen(false)}>
              Done
            </Button>
          </div>
        </div>
      </Sheet>
    </div>
  );
}
