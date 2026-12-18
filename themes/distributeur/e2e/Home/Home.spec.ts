import { test, expect } from '@playwright/test';
import { registerHomeTests } from '../homeTests';

test.describe('Home Page', () => {
  test('home page renders key elements', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('banner').getByText('Starter Axa')).toBeVisible();
    await expect(page.getByRole('link', { name: /Logo AXA/i })).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
  });

  test('logo link points to expected target', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: /Logo AXA/i })).toHaveAttribute(
      'href',
      'https://www.axa.fr/',
    );
  });

  registerHomeTests({
    ignoredRules: ['heading-order'],
    checkHeadings: async (page) => {
      await expect(page.getByRole('heading', { level: 1, name: 'Accueil' })).toBeVisible();
      await expect(page.getByRole('heading', { level: 2, name: 'Home' })).toBeVisible();
    },
  });
});
