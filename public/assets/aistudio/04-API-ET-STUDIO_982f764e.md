# 04 — Spécification de l'API et du studio

## 1. API : `GET /api/avatar`

### Paramètres (tous optionnels, tous validés par zod en liste blanche)

| Param | Valeurs | Défaut | Notes |
|---|---|---|---|
| `seed` | string 1–64 car., `[\w\-.@+ ]` | `default` | Sans `seed` ni `code` : **ne pas** utiliser `Math.random()` (cache impossible) → seed `default` |
| `code` | `v1.<base64url>` ≤ 200 car. | — | Prioritaire sur `seed` s'il est valide ; invalide → 400 |
| `format` | `svg` \| `png` | `svg` | |
| `size` | entier 32–1024 | 256 | |
| `framing` | `full` \| `bust` | `bust` | |
| `shape` | `square` \| `rounded` \| `circle` | `circle` | |
| `transparent` | `0` \| `1` | `0` | |
| Overrides (`skin`, `expression`, `pose`, `tilt`, `neckwear`, `neckColor`, `headwear`, `eyewear`, `prop`, `effects`, `bg`, `bgColor`) | valeurs du catalogue | — | Appliqués **par-dessus** la config issue du seed/code. Valeur inconnue → 400 avec message listant les valeurs valides |

### Réponses

| Cas | Status | Corps |
|---|---|---|
| OK svg | 200 | `image/svg+xml; charset=utf-8` |
| OK png | 200 | `image/png` |
| Param invalide | 400 | JSON `{ error, details[] }` (jamais d'écho brut de l'entrée) |
| Erreur interne | 500 | JSON générique, aucune stack |

### Headers

```
Cache-Control: public, max-age=31536000, s-maxage=31536000, immutable
ETag: "<hash de l'URL normalisée + ENGINE_VERSION>"
Content-Type: image/svg+xml; charset=utf-8
X-Content-Type-Options: nosniff
Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; sandbox
Cross-Origin-Resource-Policy: cross-origin
Access-Control-Allow-Origin: *
Vary: Accept-Encoding
```

Pour les erreurs 400 : `Cache-Control: public, max-age=60`.

> Cache `immutable` d'un an : valable **uniquement** car la sortie est déterministe. Toute évolution visuelle d'un avatar existant est interdite (nouvelle `ENGINE_VERSION` + ancien rendu conservé).

### Normalisation d'URL
Avant hash/ETag, trier les paramètres et retirer ceux égaux à leur valeur par défaut, pour maximiser les hits CDN.

### Runtime
- SVG : peut tourner en edge, mais **un seul runtime pour la route** pour simplifier → `export const runtime = 'nodejs'` (nécessaire pour `sharp` en PNG).
- `export const dynamic = 'force-static'` **interdit** (la route lit les query params) ; le cache vient des headers + CDN.

## 2. Studio : `app/page.tsx` (≤ 120 lignes)

### Mise en page
- **Desktop** : 2 colonnes — à gauche l'aperçu (sticky), à droite les contrôles en onglets. **Mobile** : aperçu en haut, contrôles en tiroir/onglets défilants.
- Thème sombre par défaut, moderne, fidèle à la charte orange/crème de la mascotte (pas le slate générique).

### Zones

1. **Aperçu** : avatar 240 px, bascule `Buste / Corps entier`, bascule `Rond / Arrondi / Carré`, fond transparent on/off. Animation douce (Framer Motion) au changement.
2. **Seed** : champ texte + bouton **🎲 Aléatoire** + bouton « Verrouiller ce slot » par catégorie (le hasard ne touche pas aux slots verrouillés).
3. **Onglets de personnalisation** : `Corps` (skin), `Visage` (expression, inclinaison), `Pose`, `Tenue` (cravate, couleur), `Tête` (couvre-chef, lunettes), `Accessoires` (prop, effets), `Fond`.
   Chaque option = vignette cliquable (mini-avatar rendu par le moteur), état sélectionné visible, navigation clavier.
4. **Sortie** (panneau « Utiliser ») : 
   - URL API complète (copier)
   - Code `<img src="…" width height alt>` (copier)
   - `code` d'avatar (copier) — « à stocker dans ta base »
   - Boutons **Télécharger SVG** / **Télécharger PNG**
5. **Galerie** : grille de 24 seeds aléatoires pour juger la variété (bouton « Regénérer »).

### États
- État unique `AvatarConfig` + `RenderOptions` + `locks` dans un store Zustand.
- Modifier le seed recalcule la config (hors slots verrouillés) ; modifier un slot ne change pas le seed mais bascule en mode « personnalisé » (le `code` devient la référence).
- Persistance : aucune (ou `localStorage` du dernier état, optionnel).

### Composants (tous ≤ 50 lignes)
`AvatarPreview`, `AvatarImage`, `SeedBar`, `OptionGrid`, `OptionThumb`, `TabsPanel`, `ColorSwatches`, `OutputPanel`, `CopyField`, `Gallery`, `ToggleGroup`.

### Accessibilité & UX
- `alt` dynamique (« Avatar mascotte, expression joyeuse »).
- Toutes les vignettes sont des `button` avec `aria-pressed`.
- Toasts de confirmation à la copie.
- Aucun layout shift : tailles réservées.
