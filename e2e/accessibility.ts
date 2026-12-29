import { AxeBuilder } from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

export async function expectAccessible(
  page: Page,
  {
    strict = false,
    exceptions = {},
    prospectError = false,
  }: {
    strict?: boolean;
    exceptions?: Record<string, string>;
    prospectError?: boolean;
  } = {},
) {
  const scan = new AxeBuilder({ page });
  if (prospectError) {
    // Canopée 2.0.0 injecte ce pictogramme décoratif sans alternative à côté du titre d'erreur.
    scan.exclude('.af-icon--error > svg.af-svg[role="img"]');
  }
  const { violations } = await scan.analyze();
  const blocking = violations.filter(
    ({ id, impact }) =>
      (strict || impact === 'critical' || impact === 'serious') &&
      !(Object.hasOwn(exceptions, id) && exceptions[id]?.trim()),
  );
  expect(
    blocking,
    `Axe : ${blocking.map(({ id, impact }) => `${id} (${impact})`).join(', ')}`,
  ).toHaveLength(0);
}
