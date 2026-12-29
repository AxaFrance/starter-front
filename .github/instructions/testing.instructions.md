---
applyTo: 'src/**/*.test.*,src/**/*.spec.*,e2e/**/*.ts,themes/**/e2e/**/*.ts,themes/**/__tests__/**'
---

# Tester le comportement

Utiliser `npm test -- src/pages/NomPage` pour la logique locale, les bornes et
les schémas. Pour les interactions entre vues et l'accessibilité, utiliser
`npm run e2e -- e2e/NomPage --project=chromium`. Adapter le chemin à la cible.
Ne pas contourner la configuration du projet avec un lanceur sans `--config`.

Tester les rôles, libellés, erreurs visibles, focus et états dynamiques. Préférer
les assertions réessayées aux pauses arbitraires. Utiliser des données fictives.
Les tests ne doivent pas reproduire l'implémentation ni affaiblir une assertion
pour passer. Signaler toute validation échouée ou non exécutée.
