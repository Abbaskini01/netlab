import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'desktop-1440', width: 1440, height: 900 },
] as const;

const THEMES = [
  { name: 'Dark', dataset: 'dark' },
  { name: 'Light', dataset: 'light' },
] as const;

const ROUTES = [
  { label: 'Home', path: '/', heading: /dashboard/i },
  { label: 'Learn', path: '/learn', heading: /learn/i },
  { label: 'Labs', path: '/labs', heading: /labs/i },
  { label: 'Real World', path: '/real-world', heading: /real world/i },
  { label: 'Practice', path: '/practice', heading: /practice/i },
] as const;

for (const viewport of VIEWPORTS) {
  for (const theme of THEMES) {
    test(`navigates all 5 routes at ${viewport.name} in ${theme.name} theme with no overflow or serious/critical axe violations`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');

      await page.getByRole('radio', { name: theme.name }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme.dataset);

      for (const route of ROUTES) {
        const navLinks = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', {
          name: route.label,
        });
        await navLinks.first().click();

        await expect(page).toHaveURL(new RegExp(`${route.path === '/' ? '/$' : route.path}$`));
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.heading);
        await expect(navLinks.first()).toHaveAttribute('aria-current', 'page');

        const hasHorizontalScroll = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(hasHorizontalScroll, `Horizontal scroll on ${route.path} at ${viewport.name}`).toBe(
          false,
        );

        const axeResults = await new AxeBuilder({ page }).analyze();
        const blockingViolations = axeResults.violations.filter(
          (v) => v.impact === 'serious' || v.impact === 'critical',
        );
        expect(
          blockingViolations,
          `Axe violations on ${route.path} (${viewport.name}, ${theme.name})`,
        ).toEqual([]);
      }
    });
  }
}
