import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import config from '../../../config/playwright.config';

const project = process.env['AXA_BENCH_PROJECT'];
if (!project || !existsSync(resolve(project, 'features/specifications.md'))) {
  throw new Error('AXA_BENCH_PROJECT doit désigner la copie Prospect à évaluer.');
}
const server = config.webServer;
if (!server || Array.isArray(server)) throw new Error('Serveur Playwright unique attendu.');

export default defineConfig({
  ...config,
  projects: config.projects?.filter(({ name }) => name === 'chromium'),
  testDir: '.',
  testMatch: 'demo.spec.ts',
  webServer: { ...server, cwd: resolve(project) },
  retries: 0,
  reporter: 'list',
});
