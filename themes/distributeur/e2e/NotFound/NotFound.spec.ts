import { test, expect } from '@playwright/test';
import { expectAccessible } from '../accessibility';

const NOT_FOUND_HEADING = 'Page Not Found distributeur';

test.describe('Not Found Page', () => {
  test('unknown routes show 404 page', async ({ page }) => {
    const invalidRoutes = ['/nonexistent-page', '/admin', '/api/users', '/%20special%20'];

    for (const route of invalidRoutes) {
      await page.goto(route);
      await expect(page.getByRole('heading', { name: NOT_FOUND_HEADING })).toBeVisible();
    }
  });

  test('rapid navigation ends on 404', async ({ page }) => {
    await page.goto('/page1');
    await expect(page.getByRole('heading', { name: NOT_FOUND_HEADING })).toBeVisible();
    await page.goto('/page2');
    await expect(page.getByRole('heading', { name: NOT_FOUND_HEADING })).toBeVisible();
    await page.goto('/page3');

    await expect(page.getByRole('heading', { name: NOT_FOUND_HEADING })).toBeVisible();
  });

  test('404 page: no critical or serious axe violations', async ({ page }) => {
    await page.goto('/nonexistent-page');
    await expect(page.getByRole('heading', { name: NOT_FOUND_HEADING })).toBeVisible();
    await expectAccessible(page);
  });
});
