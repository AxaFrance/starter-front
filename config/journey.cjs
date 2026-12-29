const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { detectTheme } = require('./skills.cjs');

function architecture(root) {
  if (fs.existsSync(path.join(root, 'src/features'))) {
    throw new Error('src/features interdit : créer les pages dans src/pages/.');
  }
  return detectTheme(path.join(root, 'src'));
}

function snapshot(root, source) {
  const files = new Set(fs.globSync('features/**/*', { cwd: root }));
  if (source) files.add(source);
  const entries = [];
  for (const file of [...files].sort((a, b) => a.localeCompare(b, 'fr'))) {
    const absolute = path.resolve(root, file);
    if (!fs.statSync(absolute).isFile()) continue;
    entries.push([file, createHash('sha256').update(fs.readFileSync(absolute)).digest('hex')]);
  }
  if (!entries.length) throw new Error('Aucune spécification à protéger.');
  return { theme: architecture(root), source, entries };
}

function run(root, mode, source) {
  const file = path.join(root, 'node_modules/.tmp/journey.json');
  if (mode === 'architecture') {
    console.log(`Architecture : ${architecture(root)}`);
  } else if (mode === 'start') {
    const initial = snapshot(root, source);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(initial), { flag: 'wx' });
    console.log('Référence enregistrée. Terminer avec npm run journey:check.');
  } else if (mode === 'check') {
    const initial = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (JSON.stringify(initial) !== JSON.stringify(snapshot(root, initial.source))) {
      throw new Error('Spécifications ou thème modifiés pendant la génération. Vérifiez le diff.');
    }
    fs.unlinkSync(file);
    console.log('Spécifications et thème inchangés.');
  } else {
    throw new Error('Commande attendue : architecture, start ou check.');
  }
}

if (require.main?.filename === __filename)
  run(path.resolve(__dirname, '..'), process.argv[2], process.argv[3]);
module.exports = { run };
