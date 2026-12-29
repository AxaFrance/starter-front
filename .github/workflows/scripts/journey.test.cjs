const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { run } = require('../../../config/journey.cjs');

test('compare the actual initial specs, reject replacement and allow recovery', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'journey-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'features'));
  fs.mkdirSync(path.join(root, 'src'));
  const spec = path.join(root, 'features/spec.md');
  fs.writeFileSync(spec, 'draft');
  fs.writeFileSync(path.join(root, 'src/main.tsx'), "import '@axa-fr/canopee-react/prospect';");
  run(root, 'start');
  fs.writeFileSync(spec, 'changed');
  assert.throws(() => run(root, 'start'), /EEXIST/);
  assert.throws(() => run(root, 'check'), /modifiés/);
  fs.writeFileSync(spec, 'draft');
  run(root, 'check');
  fs.writeFileSync(path.join(root, 'src/new.tsx'), "import '@axa-fr/canopee-react/distributeur';");
  assert.throws(() => run(root, 'architecture'), /incompatibles/);
  fs.mkdirSync(path.join(root, 'src/features'));
  assert.throws(() => run(root, 'architecture'), /interdit/);
});
