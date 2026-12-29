# Travailler avec le starter AXA

## Choisir le périmètre selon la demande, avant toute écriture

- **Contribution au starter** : modifier les sources versionnées du thème, du
  générateur ou de la configuration concernée, pas uniquement leur copie générée.
  Utiliser le mode contributeur du README. Tester les thèmes affectés dans des
  copies jetables. Ne jamais lancer l'installation standard dans le dépôt de
  travail : elle retire notamment `.git/`.
- **Parcours applicatif** : travailler dans `src/` et `e2e/` du projet personnalisé.
  Ne pas consulter ni modifier `themes/`. Spécifications et `features/` en lecture
  seule. `mocks/` uniquement pour un contrat HTTP demandé ; configuration,
  dépendances et outillage uniquement après justification et accord explicite.
  Ne pas régénérer le thème. Si le projet n'est pas prêt, expliquer le prérequis.
- Si les deux intentions se confondent, demander le périmètre. Une demande de
  plan ou de revue ne vaut pas autorisation de modifier des fichiers.

## Sources de vérité

Le comportement, les textes et les actions viennent exclusivement des
spécifications. Regrouper les questions fonctionnelles bloquantes et suspendre
les seules tâches dépendantes. Ne pas inventer de champ, API, délai, lien, entrée
de menu ou données. Pour un choix purement technique, suivre les conventions
locales et noter les incertitudes. Ne jamais consigner de données personnelles.

Pour générer un parcours, suivre [la méthode technique](.github/agents/technical-implementation.agent.md).
Ne charger que les règles des fichiers concernés, si elles ne sont pas déjà appliquées :

- [React, routes et formulaires](.github/instructions/react.instructions.md)
- [Tests et vérifications](.github/instructions/testing.instructions.md)
- [Styles](.github/instructions/styling.instructions.md)

Ces consignes orientent les assistants ; elles ne constituent pas un contrôle d'accès.
