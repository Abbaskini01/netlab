import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const VIEWPORTS = [
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'desktop-1440', width: 1440, height: 900 },
] as const;

const THEMES = [
  { name: 'Dark', dataset: 'dark' },
  { name: 'Light', dataset: 'light' },
] as const;

async function assertNoOverflowOrAxeViolations(page: Page, routeLabel: string) {
  const hasHorizontalScroll = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasHorizontalScroll, `Horizontal scroll on ${routeLabel}`).toBe(false);

  const axeResults = await new AxeBuilder({ page }).analyze();
  const blockingViolations = axeResults.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical',
  );
  expect(blockingViolations, `Axe violations on ${routeLabel}`).toEqual([]);
}

for (const viewport of VIEWPORTS) {
  for (const theme of THEMES) {
    test(`syllabus flow, persistence, layout, and a11y at ${viewport.name} in ${theme.name} theme`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');

      await page.getByRole('radio', { name: theme.name }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme.dataset);

      const primaryNav = page.getByRole('navigation', { name: 'Primary' });

      // 1. Navigate to /learn and check layout + a11y
      await primaryNav.getByRole('link', { name: 'Learn' }).first().click();
      await expect(page).toHaveURL(/\/learn$/);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(/learn/i);
      await assertNoOverflowOrAxeViolations(page, `/learn (${viewport.name}, ${theme.name})`);

      // 2. Open Protocol layering -> verify SIM-01 badge linking to /labs + layout/a11y
      await page.getByRole('link', { name: 'Protocol layering' }).click();
      await expect(page).toHaveURL(/\/learn\/mod-1\/m1-protocol-layering$/);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Protocol layering');
      const simLink = page.getByRole('link', { name: /SIM-01/i });
      await expect(simLink).toHaveAttribute('href', '/labs');
      await assertNoOverflowOrAxeViolations(
        page,
        `/learn/mod-1/m1-protocol-layering (${viewport.name}, ${theme.name})`,
      );

      // 3. Go back to /learn, open Data communications, verify placeholder sim note, mark complete
      await page.getByRole('link', { name: /back to learn/i }).click();
      await expect(page).toHaveURL(/\/learn$/);
      await page.getByRole('link', { name: 'Data communications' }).click();
      await expect(page).toHaveURL(/\/learn\/mod-1\/m1-data-communications$/);
      await expect(
        page.getByText('Interactive simulation coming in a later update.'),
      ).toBeVisible();

      const completeButton = page.getByRole('button', { name: /mark topic complete/i });
      await completeButton.click();
      await expect(page.getByRole('button', { name: /^completed$/i })).toHaveAttribute(
        'aria-pressed',
        'true',
      );

      // 4. Navigate to /practice, check layout/a11y, and answer a quiz question
      await primaryNav.getByRole('link', { name: 'Practice' }).first().click();
      await expect(page).toHaveURL(/\/practice$/);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(/practice/i);
      await assertNoOverflowOrAxeViolations(page, `/practice (${viewport.name}, ${theme.name})`);

      await page.getByRole('radio', { name: 'Full-duplex' }).click();
      await expect(page.getByText(/score: 1 \/ 2/i)).toBeVisible();

      // 5. Navigate to Home (/), verify updated progress on Dashboard
      await primaryNav.getByRole('link', { name: 'Home' }).first().click();
      await expect(page).toHaveURL(/\/$/);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(/dashboard/i);
      await expect(page.getByText(/1 of 50 topics completed/i)).toBeVisible();
      await expect(
        page.getByRole('progressbar', { name: /introduction and network models progress/i }),
      ).toHaveAttribute('aria-valuenow', '10');

      // 6. Reload and verify progress & completion persist
      await page.reload();
      await expect(page.getByText(/1 of 50 topics completed/i)).toBeVisible();
      await expect(
        page.getByRole('progressbar', { name: /introduction and network models progress/i }),
      ).toHaveAttribute('aria-valuenow', '10');

      await page.goto('/learn/mod-1/m1-data-communications');
      await expect(page.getByRole('button', { name: /^completed$/i })).toHaveAttribute(
        'aria-pressed',
        'true',
      );
    });
  }
}
