# Mascotte Studio — Dossier de prompts pour agents de code

> Générateur d'avatars façon **Snoovatar** (Reddit) : une mascotte originale, déterministe (même seed → même avatar), personnalisable par « slots », servie par une **API qui renvoie une image** (`<img src="…/api/avatar?seed=pseudo">`) et pilotée par un **studio visuel**.

## Contenu du dossier

| Fichier | Rôle | À donner à l'agent |
|---|---|---|
| `01-CAHIER-DES-CHARGES.md` | Vision, périmètre, contraintes | Toujours |
| `02-ARCHITECTURE.md` | Stack, arborescence, types, règles de code | Toujours |
| `03-DESIGN-MASCOTTE.md` | Spécification visuelle précise du personnage (basée sur l'image de référence) | Étapes 2 à 5 |
| `04-API-ET-STUDIO.md` | Contrat de l'API + spécification du studio | Étapes 6 à 8 |
| `05-PROMPTS-AGENT-ETAPES.md` | **Les prompts à copier-coller, étape par étape** | C'est le fichier de pilotage |
| `06-VERIFICATION-ET-LIVRAISON.md` | Checklists de validation, sécurité, perf, déploiement, intégration | Après chaque étape + fin |

## Mode d'emploi

1. Crée le projet vide, puis copie ce dossier dans `docs/` à la racine du projet.
2. Copie l'image de référence (la planche des 6 poses) dans `docs/reference/pose.jpeg`.
3. Ouvre `05-PROMPTS-AGENT-ETAPES.md` et exécute **une étape à la fois** (Claude Code, Cursor ou Kimi).
4. À la fin de chaque étape : l'agent doit cocher la checklist de l'étape. Tu ne passes à la suivante que si tout est vert.
5. Ne jamais demander plusieurs étapes dans le même prompt.

## Règle d'or

Le moteur d'avatar est du **TypeScript pur sans dépendance de rendu** : il transforme une configuration en chaîne SVG. Tout le reste (API, studio, composant React) n'est qu'une façade autour de ce moteur.

## Attention : l'art

Les tracés SVG écrits par un agent IA seront une **approximation** de la planche de référence. Deux voies :
- **Voie rapide** : l'agent dessine les parties en SVG à la main, puis itère par captures d'écran (étape 5).
- **Voie pro (recommandée pour la prod)** : redessiner/exporter les parties depuis Figma ou Illustrator en SVG, et les remplacer dans `parts/` sans toucher au moteur (les ancres sont fixées dans `03-DESIGN-MASCOTTE.md`).

Vérifie aussi la **licence** de la planche de référence avant un usage commercial : le personnage final doit être une création originale inspirée du style, pas une copie.
