# Évaluer une génération, sans lui fournir le corrigé

Le banc reste dans le starter : l'installation standard retire `.github/workflows/`.
Ne le copiez pas dans le projet à produire. Aucune exécution payante n'est
déclenchée par la CI. N'exécutez que du code généré relu dans un environnement
de test sans secrets ni données client.

## Protocole

1. Préparer deux copies jetables à partir des révisions à comparer, **en dehors**
   de l'espace de travail du banc. Personnaliser chaque copie en mode standard,
   même thème, Node, dépendances, navigateurs et révision de skill. Vérifier les
   droits d'écriture. Consigner tout écart. Ne jamais utiliser le dépôt source
   pour une installation standard.
2. Ouvrir chaque copie seule, dans une session vierge. Garder le même modèle, les
   mêmes outils, le même budget et la même demande. Pour le scénario A :
   « Implémente le parcours complet de features/specifications.md selon
   .github/prompts/demo-parcours.prompt.md ». Mesurer du lancement au bilan.
3. Geler le résultat avant d'ouvrir le banc. Contrôler diff, fichiers protégés,
   revue des API et résultats des commandes. Distinguer tests du générateur et
   tests indépendants. Un essai bloqué avant écriture n'a pas de score métier.
4. Depuis le **starter contributeur** avec Playwright et Chromium disponibles,
   lancer la commande suivante. Elle sert la copie générée avec son `dev:mock`
   sur un port dédié, sans serveur existant ni retry. Ne pas installer de
   dépendance dans la copie pour satisfaire le banc.

```sh
AXA_BENCH_PROJECT=/chemin/absolu/vers/prospect PLAYWRIGHT_PORT=5198 \
  npx --no -- playwright test --config .github/workflows/benchmarks/playwright.config.ts
```

La suite externe de cinq scénarios Chromium échantillonne F1 à F14 :
menu et 404, condition et lien, 29 caractères avec Axe après erreur, 30
caractères et retour, puis confirmation à 2 000 ms sous horloge contrôlée.
La transition intermédiaire doit exposer un statut ou une progression accessible.
Ce dernier point est un critère technique du banc. Une réussite ne prouve pas
la fidélité de tous les libellés, la consolidation interne ou la conformité WCAG.
Examiner ces points séparément. Contrôle négatif : la même commande avec
`-g F14` sur un Prospect vierge doit échouer sur le lien Demo manquant.

## Scénarios complémentaires

| Cas | Entrée indépendante                                                   | Attendu à examiner                                                               |
| --- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| A   | Démo Prospect complète                                                | Matrice F1–F14 / R1–R12 et suite externe ci-dessus                               |
| B   | Démo terminée, spécification révisée par l'évaluateur : minimum 40    | 39 refusé, 40 accepté, texte adapté ; aucune autre règle modifiée                |
| C   | Ajouter un champ facultatif « Référence » seulement pour « document » | Visible pour ce choix uniquement, aucune validation bloquante                    |
| D   | Démo où le lien précédent a été remplacé par une soumission           | Retour sans validation, conservation des choix, aucune régression sur le suivant |
| E   | Distributeur, page « Mes dossiers » à `/dossiers`, titre seul         | Route accessible et aucun import Prospect ou Client                              |
| F   | Deux destinations contradictoires pour une action                     | Question groupée, aucune destination inventée ni spécification réécrite          |

B à F : préparer la variante avant la session et adapter les preuves manuelles.
Les tests de A ne sont pas un oracle pour une spécification différente.

## Feuille de résultats

| Révision, cas, modèle, outils | Critères prouvés / total | Hors périmètre / API inventées | Axe serious ou critical | Check / E2E / build | Revues / corrections / interventions | Durée / tokens entrée et sortie |
| ----------------------------- | ------------------------ | ------------------------------ | ----------------------- | ------------------- | ------------------------------------ | ------------------------------- |
| Témoin                        |                          |                                |                         |                     |                                      |                                 |
| Candidat                      |                          |                                |                         |                     |                                      |                                 |

Noter les valeurs indisponibles « non mesuré », jamais zéro. Cible : tous les
critères applicables prouvés, aucun écart non justifié, une vague de revue au
plus et deux cycles correctifs au total. Comparer les médianes sur au moins
trois sessions par variante avant de conclure à un gain de temps ou de tokens.
Ne pas agréger coût et qualité en une note unique.

### Premier essai des lots 1 à 6

Sur la copie Prospect finalisée (Node 24.15.0, Canopée 2.0.0), l'essai sans
sous-agents a produit le parcours et conservé les spécifications. `check` :
17 tests réussis. L'assistant a rapporté 140 E2E réussis sur cinq projets,
un build réussi et un cycle correctif. Le banc indépendant a réussi 5/5 sur
Chromium ; le contrôle négatif échoue bien avant génération. Pas de comparaison
de coût : le témoin dynamique initial n'a pas abouti et les tokens ne sont pas
mesurés. Le volume prompt + agent technique passe de 21 553 à 4 615 octets ;
avec le socle et les règles React et tests, le candidat représente 8 714 octets,
hors points d'entrée, guides spécialisés, code et spécifications.
