import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'desktop-1440', width: 1440, height: 900 },
] as const;

for (const viewport of VIEWPORTS) {
  test(`placeholder page renders cleanly at ${viewport.name} with no serious/critical axe violations`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');

    const heading = page.getByRole('heading', {
      level: 1,
      name: /don't memorize the network\. run it\./i,
    });
    await expect(heading).toBeVisible();

    const hasHorizontalScroll = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalScroll).toBe(false);

    const axeResults = await new AxeBuilder({ page }).analyze();
    const blockingViolations = axeResults.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    expect(blockingViolations).toEqual([]);
  });
}
