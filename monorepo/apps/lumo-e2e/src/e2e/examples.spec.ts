import { test, expect } from '@playwright/test';

test('should navigate to the examples page and have the correct title', async ({ page }) => {
  await page.goto('/');

  // Click the examples link.
  await page.click('text=Examples');

  // Expects the URL to contain /examples.
  await expect(page).toHaveURL('/examples');

  // Expects the page to contain a heading with the name of DevExtreme Examples.
  await expect(page.getByRole('heading', { name: 'DevExtreme Examples' })).toBeVisible();
});
