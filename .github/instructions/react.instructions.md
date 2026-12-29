---
applyTo: 'src/**/*.{ts,tsx},themes/**/*.{ts,tsx}'
---

# Pages et interfaces

Une page = `src/pages/<NomPage>/` (`index.tsx`, `route.tsx`, `__tests__/`).
Pas de `src/features`. Pour des sous-routes, le dossier parent reprend le segment
de base en PascalCase et porte la route, le layout et l'état partagé. Imbriquer
chaque page, y compris celle de la route index, sous le parent. Reprendre
l'intitulé fonctionnel exact en PascalCase, accents normalisés, sans traduction,
abréviation ni préfixe du parcours. Sans intitulé, justifier la section source.
Exemple : `/demo` + « Votre demande » → `pages/Demo/VotreDemande/route`.
Utiliser les imports absolus et le routeur existant.

Réutiliser les layouts et composants métier du thème. Vérifier les API dans
les types installés, ne pas copier une variante d'un autre univers. Préserver
le HTML sémantique, le clavier, le focus, les noms accessibles et l'association
des messages d'erreur. Lien pour naviguer, bouton pour agir.

Formulaire : React Hook Form, règles demandées dans Zod, `noValidate` pour les
erreurs contrôlées, sans doublon de state ni de label. Partager uniquement les
données nécessaires. Pour une API spécifiée, définir son contrat et les réponses
MSW utiles (dont erreurs prévues) avant l'UI ; utiliser le client Query existant.
Ne pas simuler un backend non demandé.
