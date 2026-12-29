import { test, expect } from '@playwright/test';
import { expectAccessible } from '../accessibility';

test.describe('Error Page', () => {
  test('error page renders', async ({ page }) => {
    await page.goto('/error');

    await expect(page.getByRole('heading', { name: 'Error Page distributeur' })).toBeVisible();
    await expect(page.getByText('An error has occurred.')).toBeVisible();
  });

  test('error page: no critical or serious axe violations', async ({ page }) => {
    await page.goto('/error');
    await expect(page.getByRole('heading', { name: 'Error Page distributeur' })).toBeVisible();
    await expectAccessible(page);
  });
});
