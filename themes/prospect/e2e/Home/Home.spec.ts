import { test, expect } from '@playwright/test';
import { registerHomeTests } from '../homeTests';

test.describe('Home Page', () => {
  test('active tab follows current route', async ({ page }) => {
    page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const homeTab = page.getByRole('link', { name: 'Home' });
    const notFoundTab = page.getByRole('link', { name: 'Not Found Page' });
    const errorTab = page.getByRole('link', { name: 'Error Page' });

    await expect(homeTab).toHaveClass(/af-item-menu--active/);

    await notFoundTab.click();
    await expect(page).toHaveURL(/\/$|\/\*|\/%2A/);
    await expect(notFoundTab).toHaveClass(/af-item-menu--active/);

    await errorTab.click();
    await expect(page).toHaveURL(/\/error$/);
    await expect(errorTab).toHaveClass(/af-item-menu--active/);
  });

  test('home page renders key elements', async ({ page }) => {
    page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    await expect(page.getByRole('link', { name: /Logo AXA/i })).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Not Found Page' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Error Page' })).toBeVisible();
  });

  test('logo link points to home', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: /Logo AXA/i })).toHaveAttribute('href', '/');
  });

  test('home links navigate to not found and error pages', async ({ page }) => {
    page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    await page.getByRole('link', { name: 'Not Found Page' }).click();
    await expect(page.getByRole('heading', { name: 'Page introuvable' }).first()).toBeVisible();

    await page.goto('/');
    await page.getByRole('link', { name: 'Error Page' }).click();
    await expect(page).toHaveURL(/\/error$/);
    await expect(page.getByRole('heading', { name: 'Erreur technique' }).first()).toBeVisible();
  });

  registerHomeTests({
    exceptions: { 'page-has-heading-one': 'Accueil Prospect de référence sans titre de niveau 1' },
  });
});
