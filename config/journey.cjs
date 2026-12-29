const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

function architecture(root) {
  if (fs.existsSync(path.join(root, 'src/features'))) {
    throw new Error('src/features interdit : créer les pages dans src/pages/.');
  }
  const themes = new Set();
  for (const file of fs.globSync('src/**/*.{ts,tsx,js,jsx,css,scss}', { cwd: root })) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    for (const match of text.matchAll(
      /['"]@axa-fr\/canopee-(?:react|css)\/(prospect|distributeur|client)\b/g,
    )) {
      themes.add(match[1]);
    }
  }
  if (themes.size !== 1 || themes.has('client')) {
    throw new Error(`Imports Canopée absents ou incompatibles : ${[...themes].join(', ')}`);
  }
  return [...themes][0];
}

function snapshot(root, source) {
  const files = new Set(fs.globSync('features/**/*', { cwd: root }));
  if (source) files.add(source);
  const entries = [];
  for (const file of [...files].sort()) {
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

if (require.main === module) run(path.resolve(__dirname, '..'), process.argv[2], process.argv[3]);
module.exports = { run };
