---
description: 'Préparer une spécification ou livrer un parcours complet à partir de son chemin'
argument-hint: 'préparer <objectif> ou générer <chemin des spécifications>'
agent: 'technical-implementation'
---

Interprète la demande : ${input:mission:préparer un objectif ou générer depuis un chemin}.

**Préparer, ou demande sans source exploitable** : sans modifier de fichier,
recueille en une seule série les informations manquantes du
[canevas](../../docs/parcours.md#canevas). Rends une proposition de spécification
avec les inconnues signalées, sans inventer les réponses. Attends la validation
et un chemin de spécification avant l'implémentation.

**Générer** : lis le fichier indiqué et ses renvois dans le projet personnalisé.
Suis [la méthode de l'agent technique](../agents/technical-implementation.agent.md)
jusqu'aux validations et au bilan. Si l'assistant ne sait pas invoquer l'agent,
applique directement ce document. Ne lance ni installation, ni commit, ni PR.
