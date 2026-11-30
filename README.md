# Mascotte Studio

Générateur déterministe d'avatars mascotte façon Snoovatar : même `seed` → même avatar pour toujours, sans base de données, servi par une API image SVG/PNG prête pour le cache CDN et piloté par un studio visuel.

## Installation et commandes

```bash
npm install
npm run dev         # Lance le studio et l'API sur http://localhost:3000
npm run lint        # Vérifie ESLint (zéro any, limites de lignes, no-console)
npm run typecheck   # Vérifie TypeScript strict + noUncheckedIndexedAccess
npm test            # Exécute les tests unitaires, d'intégration et de perf (Vitest)
npm run build       # Build de production Next.js
```

## API `GET /api/avatar`

| Paramètre | Valeurs | Défaut | Description |
|---|---|---|---|
| `seed` | `1–64` car. `[\w\-.@+ ]` | `default` | Génère un avatar déterministe à partir d'un identifiant technique |
| `code` | `v1.<base64url>` (≤ 200 car.) | — | Configuration personnalisée compacte (prioritaire sur `seed`) |
| `format` | `svg` \| `png` | `svg` | Format de sortie |
| `size` | `32–1024` | `256` | Dimensions de l'image en pixels |
| `framing` | `bust` \| `full` | `bust` | Cadrage buste (idéal profil) ou corps entier |
| `shape` | `circle` \| `rounded` \| `square` | `circle` | Découpe finale |
| `transparent` | `0` \| `1` | `0` | Masque le fond lorsque `1` |
| Overrides | `skin`, `expression`, `pose`, `tilt`, `neckwear`, `neckColor`, `headwear`, `eyewear`, `prop`, `effects`, `bg`, `bgColor`, `bgColor2` | — | Surcharge un slot par-dessus le `seed` ou le `code` |

## Politique de versions (Append-Only)

- **Catalogues immuables** (`features/avatar-engine/catalog.ts`) : tout ajout d'option ou de couleur se fait **uniquement à la fin** des tableaux `as const`.
- **Ordre PRNG figé** (`features/avatar-engine/seed-to-config.ts`) : l'ordre de tirage des 13 propriétés est verrouillé pour `ENGINE_VERSION = 1`.
- **Comment ajouter une option** :
  1. Ajouter l'identifiant à la fin du tableau concerné dans `catalog.ts`.
  2. Implémenter le rendu dans `features/avatar-engine/parts/*.ts` (le `switch` exhaustif avec `never` signale immédiatement tout cas manquant à la compilation).
  3. Ajouter son libellé français dans `features/avatar-studio/labels.ts`.
  4. Vérifier que les snapshots (`alice`, `bob`, `user_1`) restent inchangés via `npm test`.
