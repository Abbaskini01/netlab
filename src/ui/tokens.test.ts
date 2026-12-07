import { describe, expect, it } from 'vitest';

type ThemeName = 'dark' | 'light' | 'contrast';

function relativeLuminance(hex: string): number {
  const normalized = hex.trim();
  if (!/^#[0-9A-Fa-f]{6}$/.test(normalized)) {
    throw new Error(`Expected 6-digit hex color, got "${hex}"`);
  }
  const channels = [
    parseInt(normalized.slice(1, 3), 16),
    parseInt(normalized.slice(3, 5), 16),
    parseInt(normalized.slice(5, 7), 16),
  ].map((channel) => {
    const srgb = channel / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * (channels[0] ?? 0) + 0.7152 * (channels[1] ?? 0) + 0.0722 * (channels[2] ?? 0);
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

function parseThemeTokens(css: string): Record<ThemeName, Record<string, string>> {
  const themes: Record<ThemeName, Record<string, string>> = {
    dark: {},
    light: {},
    contrast: {},
  };

  const blockRegex = /\[data-theme=['"]?(dark|light|contrast)['"]?\]\s*\{([^}]*)\}/g;
  for (const match of css.matchAll(blockRegex)) {
    const theme = match[1] as ThemeName;
    const body = match[2] ?? '';
    for (const varMatch of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
      const name = varMatch[1];
      const value = varMatch[2]?.trim();
      if (name && value) {
        themes[theme][name] = value;
      }
    }
  }
  return themes;
}

describe('src/ui/tokens.css contrast compliance', () => {
  const themes = parseThemeTokens(__TOKENS_CSS__);

  const textTokens = ['--text', '--text-muted', '--accent', '--success', '--warning', '--danger'];
  const layerTokens = [
    '--layer-1',
    '--layer-2',
    '--layer-3',
    '--layer-4',
    '--layer-5',
    '--layer-6',
    '--layer-7',
  ];

  for (const themeName of ['dark', 'light', 'contrast'] as const) {
    it(`${themeName} theme meets WCAG AA (>= 4.5:1) for text, semantic, and layer tokens on --bg and --surface`, () => {
      const tokens = themes[themeName];
      const bg = tokens['--bg'];
      const surface = tokens['--surface'];
      expect(bg).toBeDefined();
      expect(surface).toBeDefined();

      for (const token of [...textTokens, ...layerTokens]) {
        const value = tokens[token];
        expect(value, `Missing ${token} in ${themeName}`).toBeDefined();
        if (value && bg && surface) {
          expect(
            contrastRatio(value, bg),
            `${themeName} ${token} (${value}) on --bg (${bg})`,
          ).toBeGreaterThanOrEqual(4.5);
          expect(
            contrastRatio(value, surface),
            `${themeName} ${token} (${value}) on --surface (${surface})`,
          ).toBeGreaterThanOrEqual(4.5);
        }
      }

      const accent = tokens['--accent'];
      const accentContrast = tokens['--accent-contrast'];
      expect(accent).toBeDefined();
      expect(accentContrast).toBeDefined();
      if (accent && accentContrast) {
        expect(
          contrastRatio(accentContrast, accent),
          `${themeName} --accent-contrast on --accent`,
        ).toBeGreaterThanOrEqual(4.5);
      }
    });

    it(`${themeName} theme meets >= 3.0:1 for --border on --bg and --surface`, () => {
      const tokens = themes[themeName];
      const bg = tokens['--bg'];
      const surface = tokens['--surface'];
      const border = tokens['--border'];
      expect(bg).toBeDefined();
      expect(surface).toBeDefined();
      expect(border).toBeDefined();

      if (bg && surface && border) {
        expect(
          contrastRatio(border, bg),
          `${themeName} --border (${border}) on --bg (${bg})`,
        ).toBeGreaterThanOrEqual(3.0);
        expect(
          contrastRatio(border, surface),
          `${themeName} --border (${border}) on --surface (${surface})`,
        ).toBeGreaterThanOrEqual(3.0);
      }
    });
  }
});
