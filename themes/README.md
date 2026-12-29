# Projet React + TypeScript — thème {{theme}}

Projet généré à partir du [starter front AXA](https://github.com/AxaFrance/starter-front) avec le thème `{{theme}}` du Design System Canopée.

Utilisez Node.js 22.22.3 ou plus récent dans la branche 22, 24.15.0 ou plus récent dans la branche 24, ou Node.js 26 et plus.

## Premiers pas

L'installation a retiré les métadonnées Git du starter. Créez votre dépôt, puis activez les hooks Git :

```bash
git init
npm run prepare
npm run dev
```

## Scripts disponibles

- `npm run dev` : lance le serveur de développement.
- `npm run dev:mock` : lance le serveur de développement avec les mocks activés (`VITE_MSW=true`).
- `npm run build` : compile TypeScript puis génère le build de production.
- `npm run build:mock` : génère un build avec `VITE_MSW=true`.
- `npm run preview` : prévisualise le build localement.
- `npm run check:architecture` : vérifie les imports Canopée et l'absence de `src/features`.
- `npm run journey:start -- features/specifications.md` puis `npm run journey:check` : encadrent les écritures de l'assistant et comparent le thème, les fichiers de `features/` et l'entrée fournie. En cas d'échec, relire le diff sans écraser le témoin `node_modules/.tmp/journey.json` ; il disparaît au succès.
- `npm run preview:mock` : prévisualise le build avec `VITE_MSW=true`.
- `npm run lint` : exécute Oxlint.
- `npm run lint:styles` : exécute Stylelint sur les fichiers CSS/SCSS.
- `npm run format` : formate le code avec Oxfmt.
- `npm run format:check` : vérifie le formatage sans modifier les fichiers.
- `npm test` : exécute les tests unitaires avec Vitest.
- `npm run test:watch` : lance Vitest en mode watch.
- `npm run test:coverage` : exécute les tests unitaires et génère la couverture (`coverage/lcov.info`).
- `npm run e2e` : exécute les tests E2E avec Playwright.
- `npm run e2e:ui` : lance Playwright avec l'interface interactive.
- `npm run e2e:debug` : lance Playwright en mode debug.
- `npm run verify:skills` : contrôle hors ligne le thème, les entrées des skills, les références Canopée et la révision.
- `npm run update:skills` : réinstalle explicitement le skill du thème à la révision fixée dans `config/skills.cjs`, sans toucher au skill de sécurité. Une ancienne installation sans `.revision` doit être réinstallée une fois.

## Structure du projet

- `src/main.tsx` : point d'entrée (React Query, mocks MSW, routeur).
- `src/routing/` : chemins de l'application (`appRoutes.ts`) et routeur (`router.tsx`).
- `src/layouts/MainLayout/` : layout principal et navigation.
- `src/pages/` : une page par dossier (`Home`, `NotFound`, `ErrorPage`) avec sa route et ses tests.
- `src/styles/` : styles partagés (custom media queries).
- `mocks/` : handlers et setups MSW.
- `e2e/` : tests Playwright.
- `config/` : configurations des outils, appelées explicitement par les scripts npm (`--config`).
- `.github/agents/` et `.github/skills/` : agents et skills pour l'assistant de code.

Selon le thème, `features/` et `.github/prompts/` contiennent aussi des spécifications de parcours et un prompt de démonstration.

## Design System Canopée

Pour une installation Git hors des emplacements système habituels, définir
`AXA_GIT_EXECUTABLE` avec un chemin absolu avant la mise à jour du skill.

- Importez les composants depuis `@axa-fr/canopee-react/{{theme}}`.
- Le skill Canopée du thème est installé dans `.github/skills/`. Vérifiez sa présence avec `npm run verify:skills` et mettez-le à jour avec `npm run update:skills`.
- L'agent `design-system-expert` vérifie la conformité des composants, props et variantes utilisés.

## Routage

Le projet utilise le Data Router de React Router (`createBrowserRouter`).

- La page d'accueil `src/pages/Home/` est servie sur `/`.
- La page d'erreur `src/pages/ErrorPage/` est servie sur `/error`.
- Toute autre route affiche `src/pages/NotFound/`.
- Les imports absolus depuis `src/` sont supportés (ex. `routing/router`, `pages/Home/route`) via `compilerOptions.paths` dans `config/tsconfig.app.json`.

## Données et mocks

- React Query est configuré dans `src/main.tsx` (`retry: 1`, `refetchOnWindowFocus` désactivé). Les devtools ne sont chargés qu'en développement.
- MSW démarre uniquement en développement avec `VITE_MSW=true`. Les handlers sont dans `mocks/handlers.ts` et sont partagés avec les tests unitaires (`config/setupTest.ts`).
- Par défaut, les mocks sont désactivés. Pour les activer localement, créez un fichier `.env.local` avec `VITE_MSW=true`, ou utilisez les scripts `dev:mock`, `build:mock` et `preview:mock`.

## Formulaires

Les formulaires utilisent `react-hook-form` avec des schémas `zod` (`@hookform/resolvers/zod`) pour la validation et l'inférence des types.

## Tests

- Tests unitaires : Vitest et Testing Library (`jsdom`), configurés dans `config/vite.config.ts` et `config/setupTest.ts`.
- Tests E2E : Playwright (`config/playwright.config.ts`) sur Chromium, Firefox, WebKit, Pixel 5 et iPhone 12. Le serveur de test est lancé avec `npm run dev:mock` sur le port `5174` (modifiable avec `PLAYWRIGHT_PORT`).
- Accessibilité : `npm run e2e -- -g axe` analyse accueil et erreurs. Attendez l'état visible puis utilisez `await expectAccessible(page)` depuis `e2e/accessibility.ts` pour bloquer les violations `critical` et `serious`, y compris sur les états dynamiques. Complétez par le clavier et le focus.

Privilégiez les tests E2E pour les parcours utilisateur et l'accessibilité ; gardez les tests unitaires légers.

## Qualité du code

- Oxlint (`config/.oxlintrc.json`) pour le JavaScript/TypeScript/React. Désactivation ciblée : `// oxlint-disable-next-line <regle> -- <justification>`.
- Stylelint (`config/stylelint.config.js`) pour le CSS/SCSS.
- Oxfmt (`config/.oxfmtrc.json`) pour le formatage. Le skill Canopée téléchargé (`.github/skills/canopee-*`) n'est pas formaté, pour rester identique à sa source.
- Husky et lint-staged formatent et lintent les fichiers modifiés avant chaque commit.

## Analyse Sonar

La configuration est dans `sonar-project.properties`. Renseignez `sonar.projectKey` et `sonar.projectName` avant la première analyse. La couverture est lue depuis `coverage/lcov.info`, générée par `npm run test:coverage`.

## Convention de commits

Les messages de commit sont vérifiés par commitlint (hook `commit-msg`) et suivent le format `<type>: <sujet>`, par exemple `feat: add login page`.

Types courants : `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`, `build`, `perf`, `revert`.
