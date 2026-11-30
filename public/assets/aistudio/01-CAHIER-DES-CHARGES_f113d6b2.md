# 01 — Cahier des charges

## 1. Vision

Créer l'équivalent d'un **Snoovatar** : un avatar de profil basé sur une mascotte de marque, que l'utilisateur peut personnaliser, et qui s'obtient aussi automatiquement (au hasard mais de façon stable) à l'inscription.

Inspiration : Snoo (Reddit) — mascotte reconnaissable à sa silhouette, avatars personnalisables, communautés qui créent leurs variantes. Ici : **notre propre mascotte** (voir `03-DESIGN-MASCOTTE.md`) : petit personnage orange-jaune à tête large et deux oreilles rondes, cravate orange, corps court, style 3D-cartoon doux.

## 2. Objectifs

1. **Moteur déterministe** : `seed` (pseudo, ID, email haché) → configuration → SVG. Même seed = même avatar, pour toujours, sans base de données.
2. **Personnalisation par slots** : couleur du corps, expression, pose, inclinaison de tête, cravate/tenue, couvre-chef, lunettes, accessoire en main, effets, fond, cadrage.
3. **API image** : `GET /api/avatar?...` renvoie un SVG (ou PNG) directement utilisable dans une balise `<img>` d'un autre projet.
4. **Studio visuel** : page pour tester, randomiser, personnaliser, copier l'URL / le code de l'avatar, télécharger.
5. **Code d'avatar** : une configuration personnalisée se sauvegarde sous forme d'une courte chaîne (`code`) que le projet principal stocke dans sa propre base (un simple champ texte).

## 3. Hors périmètre (v1)

- Pas de base de données, pas d'authentification, pas de compte dans cette app.
- Pas de boutique/achat d'accessoires.
- Pas d'animation (prévoir l'architecture, pas l'implémentation).

## 4. Cas d'usage

| Cas | Appel |
|---|---|
| Avatar par défaut à l'inscription | `/api/avatar?seed=<userId>` |
| Avatar personnalisé sauvegardé | `/api/avatar?code=<code>` |
| Photo de profil ronde (buste) | `/api/avatar?seed=<userId>&framing=bust&shape=circle` |
| Image pour email / OpenGraph | `/api/avatar?seed=<userId>&format=png&size=256` |
| Aperçu dans le studio | composant `<AvatarImage />` |

## 5. Contraintes non fonctionnelles

- **Montée en charge : 1 million d'utilisateurs.** Les réponses sont déterministes → cache CDN agressif (`immutable`), zéro appel externe, zéro état serveur.
- **Sécurité** : aucune entrée utilisateur n'est jamais injectée telle quelle dans le SVG. Toutes les valeurs passent par une liste blanche (enums, palettes, regex hex strictes). Voir `06`.
- **Maintenabilité** : composants ≤ 50 lignes, pages ≤ 120 lignes, zéro `any`, architecture par features. Voir `02`.
- **Stabilité des avatars** : un avatar généré aujourd'hui doit être identique dans 2 ans (voir règle « palettes append-only » dans `02`).
- **Performance** : génération SVG < 5 ms ; PNG < 80 ms ; taille SVG < 12 Ko.
- **Accessibilité** : `alt` pertinent, contraste des contrôles du studio, navigation clavier.

## 6. Langue

Interface du studio, TSDoc et commentaires en **français**. Identifiants de code en anglais ou français selon `02` (types/clefs en anglais, libellés UI en français).

## 7. Critères de succès

- [ ] 1000 seeds différents produisent 1000 avatars valides, visuellement variés, sans artefact.
- [ ] Le même seed donne exactement le même SVG (test automatisé).
- [ ] L'API répond avec le bon `Content-Type` et les bons headers de cache/sécurité.
- [ ] Le studio permet de tout personnaliser et de copier une URL fonctionnelle.
- [ ] Une `<img>` dans un projet externe affiche l'avatar sans configuration CORS.
