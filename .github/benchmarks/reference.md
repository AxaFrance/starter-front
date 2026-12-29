# Référence avant optimisation — parcours Prospect

Point de départ : `bdb303a69ef4e5a128aab6312129b9627a87167b`, Canopée React 2.0.0,
Node 24.15.0. Personnalisation Prospect réalisée dans une copie jetable avec
`npm run scaffold customize prospect`. Le point d'entrée du skill présent dans
cette copie a été lu, indépendamment de l'inventaire `verify:skills`.

| Surface versionnée                              | Octets UTF-8 |
| ----------------------------------------------- | -----------: |
| Prompt de démonstration                         |        8 980 |
| Agent technique                                 |       12 573 |
| Ensemble des dix agents, agent technique inclus |       68 911 |

Ce sont des tailles de fichiers, **pas des tokens facturés**. Le chemin normal
prompt + agent représente 21 553 octets ; le repli qui demande de lire tous les
agents représente 77 891 octets, hors skills, spécifications et code.

```sh
git show bdb303a:themes/prospect/.github/prompts/demo-parcours.prompt.md | wc -c
git show bdb303a:.github/agents/technical-implementation.agent.md | wc -c
git archive bdb303a .github/agents | tar -xO | wc -c
```

## Essai de génération

La première tentative s'est arrêtée avant l'écriture : espace temporaire non
accessible en écriture pour l'assistant. Aucun critère F1 à F14 n'a été évalué.
Durée de génération, tokens et taux de réussite : **non mesurés**. Ne pas
comptabiliser cet essai comme un échec fonctionnel ni comme une référence de coût.

Pour rejouer le témoin, ouvrir une **copie jetable** de cette révision comme
espace de travail accessible en écriture et y générer Prospect. Ne pas lancer
l'installation standard dans le dépôt de contribution : elle retire son historique Git.
Noter la révision du skill distant, non figée à cette date. Dans une session vierge,
demander « Implémente le parcours complet de features/specifications.md selon
.github/prompts/demo-parcours.prompt.md ». Ne pas fournir les tests de contrôle
à l'assistant. Conserver la production et les résultats des commandes hors du starter.
