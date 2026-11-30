# Audit de sécurité (20 points)

Vérification de conformité selon `docs/06-VERIFICATION-ET-LIVRAISON.md` §2 :

## Entrées
1. **Liste blanche Zod** : **OK** — Tous les paramètres HTTP passent par `RequestParamsSchema.strict()` (`features/avatar-engine/schema.ts`).
2. **Validation `seed`** : **OK** — Longueur 1–64 et regex stricte `^[\w\-.@+ ]+$`.
3. **Validation `code`** : **OK** — Longueur max 200, regex `^v1\.[A-Za-z0-9_-]+$`, `try/catch` + `AvatarConfigSchema.strict()` dans `decodeConfig`.
4. **Bornage `size`** : **OK** — Entier borné `32..1024` côté Zod et `sharp` (`limitInputPixels`).
5. **Couleurs strictes** : **OK** — Aucune couleur libre acceptée : uniquement `COLOR_IDS` et `SKIN_IDS` validés `#RRGGBB` (`tests/engine.test.ts`).
6. **Zéro injection SVG** : **OK** — Aucune donnée utilisateur brute n'est interpolée dans le SVG ; `attr()` et `escapeXml()` échappent tous les attributs.
7. **Erreurs 400 sans écho brut** : **OK** — Les erreurs 400 renvoient des messages fixes sans réécrire les valeurs ou clés inconnues (`tests/api.test.ts`).

## Sortie
8. **`Content-Type` et `nosniff`** : **OK** — `image/svg+xml; charset=utf-8` / `image/png` + `X-Content-Type-Options: nosniff` (`features/avatar-api/headers.ts`).
9. **CSP restrictive SVG** : **OK** — `default-src 'none'; style-src 'unsafe-inline'; sandbox`.
10. **Absence de balises actives SVG** : **OK** — Test automatisé sur 1000 seeds vérifiant l'absence de `<script>`, `<foreignObject>`, `on*=`, `<image>` et `href` externes (`tests/render.test.ts`).
11. **CORP / CORS lecture seule** : **OK** — `Cross-Origin-Resource-Policy: cross-origin` et `Access-Control-Allow-Origin: *` limités à la route `GET /api/avatar`.

## Application
12. **Aucun secret client ni appel sortant** : **OK** — Rendu 100 % local et déterministe.
13. **Dépendances minimales** : **OK** — Uniquement `zod`, `zustand`, `sharp`, `motion`, `lucide-react`.
14. **Protection mémoire `sharp`** : **OK** — `limitInputPixels: 2048 * 2048` et dimension bornée `32..1024`.
15. **Absence de logs de seeds** : **OK** — Règle ESLint `no-console: error` active.
16. **Recommandation de seed opaque** : **OK** — Documenté dans `docs/INTEGRATION.md` (utiliser un userId technique, jamais un email en clair).

## Disponibilité
17. **Cache immuable et normalisation** : **OK** — `Cache-Control: public, max-age=31536000, s-maxage=31536000, immutable`, `ETag` + `304`, normalisation des valeurs par défaut et tri des clés (`normalizeQueryEntries`).
18. **Rejet des paramètres inconnus** : **OK** — `.strict()` renvoie `400` pour éviter l'explosion de variantes de cache.
19. **Limitation de débit PNG** : **OK** — `checkPngRateLimit` protège le rendu CPU `sharp` (`features/avatar-api/rate-limit.ts`) tout en laissant le SVG illimité via CDN.
20. **Aucune écriture disque/base** : **OK** — Application strictement sans état serveur.
