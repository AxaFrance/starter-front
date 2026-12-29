import { expect, test, type Page } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

const message = 'A'.repeat(30);

async function answer(page: Page, length = 30) {
  await page.getByText('Non', { exact: true }).click();
  await page.getByText('Une demande de document', { exact: true }).click();
  await page.getByPlaceholder('Merci de préciser votre demande.').fill(message.slice(0, length));
  await page.getByRole('button', { name: 'Étape suivante' }).click();
}

test('F1 F2 F14 : entrée par le menu et route inconnue', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Demo', exact: true }).click();
  await expect(page).toHaveURL(/\/demo$/);
  await expect(page.getByText('Votre demande', { exact: true }).first()).toBeVisible();
  await page.goto('/demo/inconnue');
  await expect(page.getByText('Erreur 404')).toBeVisible();
  await expect(page.getByText("La page que vous recherchez n'existe pas.")).toBeVisible();
});

test('F3 F4 F5 F12 : condition et lien externe', async ({ page }) => {
  await page.goto('/demo');
  const contract = page.getByLabel(/Renseignez votre numéro de contrat/);
  await expect(contract).toHaveCount(0);
  await page.getByText('Oui', { exact: true }).click();
  await expect(contract).toBeVisible();
  await page.getByText('Non', { exact: true }).click();
  await expect(contract).toBeHidden();
  const link = page.getByRole('link', { name: /Déposer une réclamation/ });
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute(
    'href',
    'https://www.axa.fr/services-assistance/contact-axa/formulaire-reclamation.html',
  );
});

test('F6 R2 : 29 caractères et erreurs accessibles', async ({ page }) => {
  await page.goto('/demo');
  await answer(page, 29);
  await expect(
    page
      .getByText('Précisez votre demande. Votre message doit comporter au minimum 30 caractères.')
      .first(),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/demo$/);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.filter(({ impact }) => impact === 'critical' || impact === 'serious')).toEqual(
    [],
  );
});

test('F7 F9 F13 : transition à 30 caractères, retour sans valider et conservation', async ({
  page,
}) => {
  await page.goto('/demo');
  await answer(page);
  await expect(page.getByRole('status').or(page.getByRole('progressbar')).first()).toBeVisible();
  await expect(page).toHaveURL(/\/demo$/);
  await expect(page.getByLabel(/Nom de famille/)).toBeHidden();
  await expect(page).toHaveURL(/\/demo\/coordonnees$/);
  await page.getByRole('link', { name: /Étape précédente/ }).click();
  await expect(page).toHaveURL(/\/demo$/);
  await expect(page.getByPlaceholder('Merci de préciser votre demande.')).toHaveValue(message);
  await expect(page.getByRole('radio', { name: 'Non', exact: true })).toBeChecked();
});

test('F8 F10 F11 : validation, attente et retour de confirmation', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-01-15T10:00:00Z') });
  await page.goto('/demo');
  await answer(page);
  await page.getByText('Madame', { exact: true }).click();
  await page.getByLabel(/Nom de famille/).fill('Été');
  await page.getByLabel(/Prénom/).fill('Test');
  await page.getByLabel(/Numéro de téléphone/).fill('0600000000');
  await page.getByPlaceholder('JJ/MM/AAAA').fill('22/03/1990');
  await page.getByRole('textbox', { name: /E-mail/ }).fill('test@example.org');
  await page.getByRole('textbox', { name: /^Adresse/ }).fill('1 rue Exemple');
  await page.clock.pauseAt(new Date('2026-01-15T10:01:00Z'));
  await page.getByRole('button', { name: 'Valider ma demande' }).click();
  await expect(page.getByText('Nous traitons votre demande.')).toBeVisible();
  const success = page.getByText('Merci, nous avons bien pris en compte votre demande.');
  await page.clock.runFor(1999);
  await expect(success).toBeHidden();
  await page.clock.runFor(1);
  await expect(success).toBeVisible();
  await page.clock.resume();
  await expect(page).toHaveURL(/\/demo\/confirmation$/);
  await page.getByRole('link', { name: /Revenir à la page d'accueil/ }).click();
  await expect(page).toHaveURL(/\/demo$/);
});
