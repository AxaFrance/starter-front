const fs = require('node:fs');
const path = require('node:path');
const { installSkill, plugins } = require('./skills.cjs');

function replaceTemplateTokens(value, replacements) {
  return Object.entries(replacements).reduce(
    (output, [token, replacement]) => output.split(token).join(replacement),
    value,
  );
}

function copyTemplateDirRecursiveSync(src, dest, replacements, shouldSkip) {
  try {
    fs.mkdirSync(dest, { recursive: true });

    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
      const srcPath = path.join(src, entry.name);

      if (shouldSkip(srcPath)) {
        continue;
      }

      const destName = replaceTemplateTokens(entry.name, replacements);
      const destPath = path.join(dest, destName);

      if (entry.isDirectory()) {
        copyTemplateDirRecursiveSync(srcPath, destPath, replacements, shouldSkip);
      } else {
        try {
          const content = fs.readFileSync(srcPath, 'utf8');
          fs.mkdirSync(path.dirname(destPath), { recursive: true });
          fs.writeFileSync(destPath, replaceTemplateTokens(content, replacements));
        } catch (err) {
          console.warn(
            `Warning: Could not template-copy ${srcPath} to ${destPath}: ${err.message}`,
          );
        }
      }
    }
  } catch (err) {
    console.warn(`Warning: Could not process template directory ${src}: ${err.message}`);
  }
}

module.exports = function (plop) {
  plop.setGenerator('customize', {
    description: 'Copie le NotFound selon le theme AXA',
    prompts: [
      {
        type: 'list',
        name: 'theme',
        message: 'Quel thème du Design System Axa souhaitez-vous utiliser ?',
        choices: [
          { name: 'Prospect', value: 'prospect' },
          { name: 'Distributeur', value: 'distributeur' },
        ],
      },
    ],
    actions(answers) {
      const repoRoot = path.resolve(plop.getPlopfilePath(), '..');
      const skillPlugin = plugins[answers.theme];
      const sourcePaths = [path.join(repoRoot, 'themes', answers.theme)];
      const prospectResources =
        answers.theme === 'prospect'
          ? [
              {
                source: path.join(repoRoot, 'themes', 'prospect', 'features'),
                target: path.join(repoRoot, 'features'),
              },
              {
                source: path.join(repoRoot, 'themes', 'prospect', '.github', 'prompts'),
                target: path.join(repoRoot, '.github', 'prompts'),
              },
            ]
          : [];
      const targetPath = path.join(repoRoot, 'src');
      const githubSkillsRoot = path.join(repoRoot, '.github', 'skills');

      const legacySkillPath =
        skillPlugin === 'canopee-distributeur'
          ? path.join(githubSkillsRoot, 'canopee-prospect-client')
          : path.join(githubSkillsRoot, 'canopee-distributeur');

      for (const sourcePath of sourcePaths) {
        if (!fs.existsSync(sourcePath)) {
          throw new Error(`Theme source folder not found: ${sourcePath}`);
        }
      }

      for (const { source } of prospectResources) {
        if (!fs.existsSync(source)) {
          throw new Error(`Prospect resource folder not found: ${source}`);
        }
      }

      if (!fs.existsSync(targetPath)) {
        throw new Error(`Target src folder not found: ${targetPath}`);
      }

      installSkill(answers.theme);

      // Safely remove legacy skill path if it exists
      try {
        if (fs.existsSync(legacySkillPath)) {
          fs.rmSync(legacySkillPath, { recursive: true, force: true });
        }
      } catch (err) {
        console.warn(`Warning: Could not remove legacy skill path: ${err.message}`);
      }

      // Keep shared E2E helpers at the root when switching themes.
      const e2eTargetPath = path.join(repoRoot, 'e2e');
      const themesRoot = path.join(repoRoot, 'themes');
      const e2eSourcePath = path.join(themesRoot, answers.theme, 'e2e');
      for (const spec of fs.globSync('*/e2e/**/*.spec.ts', { cwd: themesRoot })) {
        const [, , ...relativeSpec] = spec.split(path.sep);
        if (!fs.existsSync(path.join(e2eSourcePath, ...relativeSpec))) {
          fs.rmSync(path.join(e2eTargetPath, ...relativeSpec), { force: true });
        }
      }
      fs.cpSync(e2eSourcePath, e2eTargetPath, { recursive: true });
      console.log(`✅ Tests E2E copiés depuis le thème ${answers.theme}`);

      for (const { source, target } of prospectResources) {
        copyTemplateDirRecursiveSync(
          source,
          target,
          {
            '{{theme}}': answers.theme,
          },
          () => false,
        );
      }

      for (const sourcePath of sourcePaths) {
        const sourceE2ePath = path.join(sourcePath, 'e2e');
        copyTemplateDirRecursiveSync(
          sourcePath,
          targetPath,
          {
            '{{theme}}': answers.theme,
          },
          (currentPath) =>
            currentPath.startsWith(sourceE2ePath) ||
            prospectResources.some(
              ({ source: resourcePath }) =>
                currentPath === resourcePath ||
                currentPath.startsWith(`${resourcePath}${path.sep}`) ||
                resourcePath.startsWith(`${currentPath}${path.sep}`),
            ) ||
            path.basename(currentPath) === 'README.md',
        );
      }

      return ['✅ Fichiers du thème copiés dans src'];
    },
  });
};
