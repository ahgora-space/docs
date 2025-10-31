import { test, expect } from '@playwright/test';

test('home page loads successfully', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Welcome to ahgora.space');
});

test('home page has a working button', async ({ page }) => {
  await page.goto('/');
  const button = page.getByRole('button', { name: /click me/i });
  await expect(button).toBeVisible();
  await button.click();
});
