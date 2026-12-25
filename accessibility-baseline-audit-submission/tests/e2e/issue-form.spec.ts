import { test, expect } from '@playwright/test';

test('issue form exposes labels and visible keyboard focus', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Report an issue' })).toBeVisible();
  await expect(page.getByLabel('Subject')).toBeVisible();
  await expect(page.getByLabel('Details')).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
});

test('skip link moves focus to main content', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Skip to main content' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
});

test('issue form announces successful example submission', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Subject').fill('Navigation feedback');
  await page.getByLabel('Details').fill('Example test submission');
  await page.getByRole('button', { name: 'Submit report' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toContainText('Your example report has been received.');
});
