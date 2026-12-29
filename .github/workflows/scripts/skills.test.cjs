const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { verify, detectTheme, plugins, revision } = require('../../../config/skills.cjs');

test('reject incomplete, mismatched and stale skills', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'skills-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const name of ['frontend-security-review', plugins.prospect]) {
    fs.mkdirSync(path.join(root, name));
    fs.writeFileSync(
      path.join(root, name, 'SKILL.md'),
      `---\nname: ${name}\ndescription: test\n---\n# Guide`,
    );
  }
  const dir = path.join(root, plugins.prospect);
  fs.mkdirSync(path.join(dir, 'references'));
  assert.throws(() => verify(root, 'prospect'), /Références/);
  fs.writeFileSync(path.join(dir, 'references/example.md'), 'Example');
  fs.writeFileSync(path.join(dir, '.revision'), 'old');
  assert.throws(() => verify(root, 'prospect'), /Révision/);
  fs.writeFileSync(path.join(dir, '.revision'), revision);
  verify(root, 'prospect');
  assert.throws(() => verify(root, 'distributeur'), /Skill attendu/);
  fs.rmSync(path.join(dir, 'SKILL.md'));
  assert.throws(() => verify(root, 'prospect'), /SKILL.md/);
});

test('refuse conflicting themes instead of selecting the first import', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'theme-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, 'page.tsx'), "import '@axa-fr/canopee-react/prospect';");
  assert.equal(detectTheme(root), 'prospect');
  fs.writeFileSync(path.join(root, 'styles.css'), "@import '@axa-fr/canopee-css/distributeur';");
  assert.throws(() => detectTheme(root), /ambigu/);
});
