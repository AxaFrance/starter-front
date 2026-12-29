import { test, expect } from '@playwright/test';
import { expectAccessible } from '../accessibility';

test.describe('Error Page', () => {
  test('error page renders', async ({ page }) => {
    await page.goto('/error');

    /* await expect(
            page.getByRole('heading', { name: 'Erreur technique' }).first(),
        ).toBeVisible(); 
        await expect(page.getByText('Erreur 500')).toBeVisible();*/
    await expect(
      page.getByText('Une erreur technique est survenue. Veuillez réessayer plus tard.'),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: /Retour à la page d'accueil/i })).toBeVisible();
  });

  test('error page: no critical or serious axe violations', async ({ page }) => {
    await page.goto('/error');
    await expect(
      page.getByText('Une erreur technique est survenue. Veuillez réessayer plus tard.'),
    ).toBeVisible();
    await expectAccessible(page, { prospectError: true });
  });
});
