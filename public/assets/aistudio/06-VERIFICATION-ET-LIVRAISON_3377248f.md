# 06 — Vérification, sécurité, performance, livraison

## 1. Vérifications transverses (après chaque étape)

- [ ] `npm run lint` · `npx tsc --noEmit` · `npm test` : tout vert
- [ ] Aucun composant > 50 lignes, aucune page > 120 lignes
- [ ] Zéro `any`, zéro `@ts-ignore`, zéro `console.log`
- [ ] `avatar-engine` n'importe ni React ni Next
- [ ] Snapshots des seeds de référence (`alice`, `bob`, `user_1`) **inchangés** (sauf nouvelle `ENGINE_VERSION` assumée)
- [ ] Aucun import circulaire
- [ ] Commit propre avec message explicite

## 2. Checklist sécurité (20 points)

**Entrées**
1. Tous les paramètres de l'API passent par un schéma zod en liste blanche.
2. `seed` : longueur 1–64, caractères autorisés uniquement.
3. `code` : longueur max 200, décodage protégé (try/catch), validation zod stricte après décodage.
4. `size` borné 32–1024 (protection mémoire sharp).
5. Couleurs : uniquement palette ou regex `^#[0-9a-fA-F]{6}$`.
6. Aucune valeur d'entrée n'est réécrite brute dans le SVG.
7. Les messages d'erreur 400 ne reflètent jamais l'entrée brute.

**Sortie**
8. `Content-Type` correct ; `X-Content-Type-Options: nosniff`.
9. CSP restrictive sur la réponse SVG (`default-src 'none'; sandbox`).
10. Le SVG ne contient ni `<script>`, ni `<foreignObject>`, ni `on*=`, ni `href` externe, ni `<image>` (test automatisé par regex sur 1000 seeds).
11. `CORP: cross-origin` et CORS `*` limités à cette route, en lecture seule (GET).

**Application**
12. Pas de secret côté client ; aucun appel sortant.
13. Dépendances : `npm audit` sans vulnérabilité haute/critique ; versions figées par le lockfile ; modules minimaux.
14. `sharp` : limites de pixels et de mémoire respectées (taille bornée).
15. Pas de logs contenant des seeds (les seeds peuvent être des identifiants/pseudos).
16. Seed = ID technique recommandé, **jamais** un email en clair (les URLs sont loguées par les CDN/navigateurs) → recommander un identifiant opaque ou un hash.

**Disponibilité**
17. Réponses cacheables un an ; normalisation d'URL pour éviter l'explosion de variantes de cache.
18. Limite de variantes : les overrides inconnus → 400 (pas de contournement du cache par paramètres bidon).
19. PNG plus coûteux : rate limit léger ou mise en cache longue, SVG recommandé par défaut.
20. Aucune route n'écrit sur disque ni en base.

## 3. Performance

| Mesure | Seuil |
|---|---|
| Génération SVG (moyenne sur 1000 seeds) | < 5 ms |
| Génération PNG 256 px | < 80 ms |
| Poids SVG max | < 12 Ko (moyenne < 8 Ko) |
| Studio : changement d'option → aperçu mis à jour | < 50 ms ressentis, aucun appel réseau |
| CLS studio | 0 |

Ajouter un test vitest de non-régression sur ces seuils (tolérance large pour éviter les tests fragiles en CI).

## 4. Déploiement (Vercel)

1. Pousser le dépôt sur GitHub, importer dans Vercel (framework Next.js détecté).
2. Aucune variable d'environnement requise en v1.
3. Vérifier en production : `curl -I "https://<app>.vercel.app/api/avatar?seed=alice"` → `cache-control` immutable, `content-type` SVG, `x-vercel-cache: HIT` au 2ᵉ appel.
4. Optionnel : domaine dédié (`avatars.tondomaine.com`) pour pouvoir changer d'hébergeur sans casser les URLs déjà stockées.

## 5. Intégration dans un autre projet

**HTML / React / Next.js (SVG)**
```html
<img
  src="https://<app>.vercel.app/api/avatar?seed=USER_ID&framing=bust&shape=circle&size=128"
  alt="Avatar de l'utilisateur"
  width="64" height="64" loading="lazy"
/>
```
Avec `next/image` : demander `format=png` (next/image n'optimise pas les SVG distants) et ajouter le domaine dans `images.remotePatterns`.

**React Native** : utiliser `format=png` (les SVG distants ne sont pas rendus nativement par `Image`).

**Base de données du projet principal** : stocker uniquement
- `avatarSeed` (string) pour l'avatar automatique, ou
- `avatarCode` (string, ≈ 80 car.) pour l'avatar personnalisé.
L'URL se reconstruit à l'affichage ; ne jamais stocker l'image.

## 6. Politique de versions

- Ajouter un élément au catalogue : **à la fin** de la liste, + test + entrée dans le README.
- Modifier le dessin d'un élément existant : autorisé **uniquement** si le changement est imperceptible ; sinon nouvelle `ENGINE_VERSION`.
- Un `code` contient sa version → les anciens avatars restent rendus par l'ancien moteur.

## 7. Critères de livraison finale

- [ ] 8 étapes cochées
- [ ] `docs/AUDIT-SECURITE.md` rempli
- [ ] `docs/INTEGRATION.md` rédigé
- [ ] README racine complet
- [ ] Déploiement Vercel testé avec `curl` et un vrai `<img>` depuis un autre projet
