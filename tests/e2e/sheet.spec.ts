import { expect, test } from '@playwright/test';

test('Sheet traps focus, closes on Escape, and returns focus to trigger', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  const trigger = page.getByRole('button', { name: 'Open inspector preview' });
  await trigger.click();

  const dialog = page.getByRole('dialog', { name: 'Packet Inspector Preview' });
  await expect(dialog).toBeVisible();

  // Focus starts inside the dialog; tabbing should cycle within the dialog, never reaching outside
  await page.keyboard.press('Tab');
  const activeInside1 = await page.evaluate(() => {
    const dlg = document.querySelector('dialog');
    return dlg ? dlg.contains(document.activeElement) : false;
  });
  expect(activeInside1).toBe(true);

  await page.keyboard.press('Tab');
  const activeInside2 = await page.evaluate(() => {
    const dlg = document.querySelector('dialog');
    return dlg ? dlg.contains(document.activeElement) : false;
  });
  expect(activeInside2).toBe(true);

  // Escape closes the dialog and returns focus to the trigger button
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});
