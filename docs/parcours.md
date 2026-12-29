# Du besoin au parcours testé

Ce guide s'utilise dans un **projet déjà personnalisé**, sur une branche de travail.
Si vous maintenez le starter, utilisez une copie jetable pour essayer la génération.
Ne relancez pas l'installation standard dans un dépôt de travail.

## Premier essai

1. Ouvrez le projet généré à sa racine. Vérifiez `npm run verify:skills` et
   l'entrée `SKILL.md` du thème. Si le skill manque, contrôlez d'abord le thème
   et la connexion au dépôt du Design System, puis `npm run update:skills`.
   Vérifiez aussi la disponibilité des navigateurs Playwright.
2. **Prospect, exemple fourni** : dans Copilot Chat, choisissez le prompt
   `/demo-parcours`. Il utilise `features/specifications.md` et ses renvois.
   Ne lui fournissez pas de données client réelles.
3. **Votre besoin, les deux thèmes** : lancez `/parcours` avec
   `préparer un parcours de demande de devis`. Relisez les questions et les
   critères. Enregistrez la spécification validée, par exemple dans
   `features/devis.md`, puis lancez `/parcours` avec `générer features/devis.md`.
   Distributeur n'embarque pas la démo Prospect.
4. Si le client ne propose pas ces commandes, joignez le
   [prompt générique](../.github/prompts/parcours.prompt.md) et dites :
   « Générer depuis `features/devis.md`. Applique les consignes du dépôt et
   la méthode technique référencée, sans modifier mes spécifications. »

```mermaid
flowchart TD
    A[Besoin] --> B{Spécification validée ?}
    B -->|Non| C[Préparer et regrouper les questions]
    C --> D[Utilisateur : valider et enregistrer]
    D --> E[Générer depuis le chemin]
    B -->|Oui| E
    E --> F[Matrice des critères et des routes]
    F --> G[Test du prochain comportement]
    G --> H[Échec attendu puis implémentation minimale]
    H --> I[Contrôle ciblé]
    I -->|Tranche suivante| G
    I -->|Terminé| J[Revues et validation globale]
    J --> K[Utilisateur : relire les preuves et essayer]
```

## Canevas

Copiez ce modèle et remplacez les crochets. Pour les sujets sans objet,
écrivez « non applicable » ; une décision inconnue reste une question.

```md
# [Nom du parcours et objectif utilisateur]

Public et thème : [...]
Point d'entrée, routes, titres exacts, accès direct et route inconnue : [...]
Pour chaque page : ordre, textes, liens et destinations, actions autorisées : [...]
Champs : clé, libellé, options, caractère obligatoire, bornes, erreurs exactes : [...]
R1 — [condition → résultat, retour, conservation et remise à zéro]
Données et HTTP : [aucun OU contrat fourni, succès, attente et erreurs]
Clavier, focus et annonces attendues : [...]
F1 — Étant donné [...], quand [...], alors [résultat visible].
F2 — [cas invalide ou limite et comportement interdit]
Hors périmètre et décisions en attente : [...]
```

Exemple Prospect : R2 refuse moins de 30 caractères. À 29 caractères, F6
attend le message sous le champ ; à 30 et autres réponses valides, F7 attend
la deuxième étape. Le délai simulé ne justifie pas d'inventer un endpoint.

## Accepter ou reprendre

Demandez une ligne par critère : `ID | route | test | résultat | limite`.
Un test non lancé n'est pas une preuve. Contrôlez les fichiers modifiés,
la navigation au clavier, le retour arrière et les erreurs. Pour la démo,
lancez `npm run dev:mock`, ouvrez `/demo` et essayez les deux branches client
et non-client. Playwright démarre son propre serveur ; inutile de le lancer
manuellement pour les E2E.

Si un contrôle échoue, indiquez par exemple : « Reprends uniquement F6,
conserve les autres comportements et les assertions, reproduis l'échec,
corrige sa cause et rejoue les contrôles affectés. » En cas d'ambiguïté métier,
faites d'abord valider la décision et mettez vous-même la spécification à jour.
Ne publiez qu'après revue du diff et des contrôles requis.
