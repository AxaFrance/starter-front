// Rattache la couverture des fichiers générés dans src/ à leurs modèles versionnés dans themes/,
// en reproduisant l'ordre de copie de config/plopfile.cjs (thème spécifique prioritaire sur le commun).
// Usage : node remap-theme-coverage.cjs <theme> [lcov source] [lcov cible]
const fs = require('node:fs');
const path = require('node:path');

const SHARED_THEME = { client: 'client-prospect', prospect: 'client-prospect' };
const THEMES = ['client', 'prospect', 'distributeur'];

const [theme, input = 'coverage/lcov.info', output = `coverage/lcov-${theme}.info`] =
  process.argv.slice(2);

if (!THEMES.includes(theme)) {
  console.error(`Thème invalide "${theme}". Attendu : ${THEMES.join(', ')}.`);
  process.exit(1);
}

const repoRoot = process.cwd();
const templateRoots = [theme, SHARED_THEME[theme]].filter(Boolean).map((name) => `themes/${name}`);

const toPosix = (value) => value.split(path.sep).join('/');

function findTemplate(generatedPath) {
  const relativePath = toPosix(path.relative('src', generatedPath));
  const generatedContent = fs.readFileSync(path.join(repoRoot, generatedPath), 'utf8');

  for (const templateRoot of templateRoots) {
    const templatePath = `${templateRoot}/${relativePath}`;
    const absoluteTemplatePath = path.join(repoRoot, templatePath);

    if (fs.existsSync(absoluteTemplatePath)) {
      const templateContent = fs
        .readFileSync(absoluteTemplatePath, 'utf8')
        .split('{{theme}}')
        .join(theme);

      if (templateContent !== generatedContent) {
        throw new Error(`${generatedPath} ne correspond plus à son modèle ${templatePath}.`);
      }

      return templatePath;
    }
  }

  return null;
}

let remapped = 0;
let kept = 0;

const lcov = fs
  .readFileSync(input, 'utf8')
  .split('\n')
  .map((line) => {
    if (!line.startsWith('SF:')) {
      return line;
    }

    const sourcePath = path.relative(repoRoot, path.resolve(repoRoot, line.slice(3)));
    const templatePath = sourcePath.startsWith(`src${path.sep}`) ? findTemplate(sourcePath) : null;

    if (templatePath) {
      remapped += 1;
      return `SF:${templatePath}`;
    }

    kept += 1;
    return `SF:${toPosix(sourcePath)}`;
  })
  .join('\n');

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, lcov);
console.log(`${output} : ${remapped} fichier(s) rattaché(s) à themes/, ${kept} conservé(s).`);
