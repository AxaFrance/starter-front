const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const revision = 'c9db70cd7782da55be4c9eb2dd64737237154129';
const plugins = { prospect: 'canopee-prospect-client', distributeur: 'canopee-distributeur' };
const root = path.resolve(__dirname, '..');
const skills = path.join(root, '.github', 'skills');

function detectTheme(directory) {
  const themes = new Set();
  for (const file of fs.globSync('**/*.{ts,tsx,js,jsx,css,scss}', { cwd: directory })) {
    const text = fs.readFileSync(path.join(directory, file), 'utf8');
    for (const match of text.matchAll(
      /['"]@axa-fr\/canopee-(?:react|css)\/(prospect|distributeur|client)\b/g,
    )) {
      themes.add(match[1]);
    }
  }
  if (themes.size !== 1 || themes.has('client')) {
    throw new Error(
      `Thème Canopée absent, ambigu ou non supporté dans src/ : ${[...themes].join(', ')}`,
    );
  }
  return [...themes][0];
}

function validateEntry(directory, name) {
  const text = fs.readFileSync(path.join(directory, 'SKILL.md'), 'utf8').replaceAll('\r\n', '\n');
  const header = /^---\n([\s\S]*?)\n---\n(?=\s*\S)/.exec(text)?.[1];
  if (!header?.split('\n').includes(`name: ${name}`) || !/^description:[ \t]+\S/m.test(header)) {
    throw new Error(`SKILL.md incomplet ou incorrect : ${name}`);
  }
  if (name.startsWith('canopee-')) {
    const refs = path.join(directory, 'references');
    const files = fs.globSync('**/*.md', { cwd: refs });
    if (!files.length || files.some((file) => !fs.statSync(path.join(refs, file)).size)) {
      throw new Error(`Références absentes ou vides : ${name}`);
    }
  }
}

function verify(directory, theme) {
  const name = plugins[theme];
  const installed = fs.readdirSync(directory).filter((file) => file.startsWith('canopee-'));
  if (installed.length !== 1 || installed[0] !== name) {
    throw new Error(`Skill attendu : ${name} seul. Trouvé : ${installed.join(', ') || 'aucun'}`);
  }
  validateEntry(path.join(directory, 'frontend-security-review'), 'frontend-security-review');
  const target = path.join(directory, name);
  validateEntry(target, name);
  if (fs.readFileSync(path.join(target, '.revision'), 'utf8').trim() !== revision) {
    throw new Error(`Révision inattendue : ${name}. Exécutez npm run update:skills.`);
  }
}

function installSkill(theme) {
  if (!Object.hasOwn(plugins, theme)) throw new Error(`Thème inconnu : ${theme}`);
  const executable =
    process.env.AXA_GIT_EXECUTABLE ??
    (process.platform === 'win32'
      ? path.join(process.env.ProgramFiles, 'Git', 'cmd', 'git.exe')
      : '/usr/bin/git');
  if (!path.isAbsolute(executable) || !fs.existsSync(executable)) {
    throw new Error('Indiquez le chemin absolu de Git via AXA_GIT_EXECUTABLE.');
  }
  const name = plugins[theme];
  const target = path.join(skills, name);
  const source = `plugins/${name}/skills/${name}`;
  fs.mkdirSync(skills, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(skills, '.install-'));
  const backup = path.join(tmp, 'previous');
  const git = (...args) => execFileSync(executable, args, { cwd: tmp, stdio: 'inherit' });
  try {
    git('init', '--quiet');
    git('remote', 'add', 'origin', 'https://github.com/AxaFrance/design-system.git');
    git('sparse-checkout', 'set', source);
    git('fetch', '--depth=1', '--filter=blob:none', 'origin', revision);
    git('checkout', '--quiet', '--detach', revision);
    const next = path.join(tmp, source);
    validateEntry(next, name);
    fs.writeFileSync(path.join(next, '.revision'), `${revision}\n`);
    if (fs.existsSync(target)) fs.renameSync(target, backup);
    try {
      fs.renameSync(next, target);
    } catch (error) {
      if (fs.existsSync(backup)) fs.renameSync(backup, target);
      throw error;
    }
    console.log(`${name} : ${revision}`);
    fs.rmSync(backup, { recursive: true, force: true });
  } finally {
    // Preserve the backup if the filesystem also refused the rollback.
    if (!fs.existsSync(backup)) fs.rmSync(tmp, { recursive: true, force: true });
  }
}

if (require.main?.filename === __filename) {
  const theme = detectTheme(path.join(root, 'src'));
  if (process.argv[2] === 'update') installSkill(theme);
  else if (process.argv[2] !== 'verify') throw new Error('Commande attendue : verify ou update');
  verify(skills, theme);
  console.log(`Skills valides : ${plugins[theme]} (${revision}), frontend-security-review`);
}

module.exports = { installSkill, verify, detectTheme, plugins, revision };
