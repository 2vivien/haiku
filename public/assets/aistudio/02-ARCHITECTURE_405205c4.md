# 02 — Architecture technique

## 1. Stack

| Besoin | Choix | Pourquoi |
|---|---|---|
| Framework | **Next.js** (App Router, dernière version stable — vérifier avec `npm view next version`) | Route Handlers + pages dans un seul projet |
| Langage | TypeScript `strict: true`, zéro `any` | Règle projet |
| UI | Tailwind CSS, shadcn/ui, Tabler Icons, Framer Motion | Conventions habituelles |
| Validation | **zod** | Liste blanche stricte de tous les paramètres |
| PNG | **sharp** (SVG → PNG) | Déjà utilisé par Next.js ; runtime Node requis |
| Tests | **vitest** | Rapide, simple pour du TS pur |
| Rendu d'avatar | **Moteur maison (TS pur → chaîne SVG)** | Voir ci-dessous |

### Pourquoi pas DiceBear ?
DiceBear est excellent, mais : (1) sa nouvelle génération de définitions de styles est encore en alpha (API qui bouge), (2) on veut un personnage unique avec un système de slots précis façon Snoovatar. Un moteur maison de ~400 lignes est plus stable, zéro dépendance, et totalement maîtrisé. **Avant d'ajouter n'importe quel module, l'agent doit faire une recherche web pour confirmer que c'est le meilleur choix actuel** (règle permanente du projet).

## 2. Arborescence (feature-based)

```
mascotte-generator/
├─ docs/                          # ce dossier + reference/pose.jpeg
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx                 # Studio (≤ 120 lignes)
│  │  └─ api/avatar/route.ts      # GET → SVG / PNG
│  ├─ features/
│  │  ├─ avatar-engine/           # ⚠ TS PUR, aucun import React/Next
│  │  │  ├─ README.md
│  │  │  ├─ types.ts              # AvatarConfig, enums
│  │  │  ├─ catalog.ts            # listes (palettes, expressions, poses, accessoires)
│  │  │  ├─ prng.ts               # xmur3 + mulberry32
│  │  │  ├─ seed-to-config.ts     # seed → AvatarConfig
│  │  │  ├─ config-code.ts        # encode/decode du `code`
│  │  │  ├─ schema.ts             # zod : params de requête + config
│  │  │  ├─ render.ts             # renderAvatarSvg(config, opts) → string
│  │  │  ├─ svg-utils.ts          # helpers (attr, group, id préfixé)
│  │  │  └─ parts/
│  │  │     ├─ background.ts  shadow.ts  body.ts  arms.ts  legs.ts
│  │  │     ├─ head.ts  ears.ts  brows.ts  eyes.ts  mouth.ts  cheeks.ts
│  │  │     ├─ neckwear.ts  headwear.ts  eyewear.ts  props.ts  effects.ts
│  │  │     └─ index.ts
│  │  ├─ avatar-studio/           # UI React
│  │  │  ├─ components/           # chaque composant ≤ 50 lignes
│  │  │  ├─ hooks/                # useAvatarConfig, useCopy, useDownload
│  │  │  ├─ store/                # Zustand (config courante)
│  │  │  ├─ services/             # buildAvatarUrl()
│  │  │  └─ README.md
│  │  └─ avatar-api/
│  │     ├─ handler.ts            # logique de la route (testable)
│  │     ├─ headers.ts            # cache + sécurité
│  │     └─ png.ts                # sharp
│  └─ lib/ (constantes, utilitaires génériques)
├─ tests/                         # vitest
└─ public/
```

Règle : **`avatar-engine` n'importe rien d'extérieur**. `avatar-api` et `avatar-studio` dépendent d'`avatar-engine`, jamais l'inverse.

## 3. Modèle de données

```ts
// types.ts (extrait — l'agent complète)
export type AvatarConfig = {
  v: 1;                       // ENGINE_VERSION
  skin: SkinId;               // palette du corps
  expression: ExpressionId;   // joyeux | content | cool | wow | confiant | fache
  pose: PoseId;               // salut | hanches | pointer | bras-tendu | pouce | poings
  tilt: -8 | -4 | 0 | 4 | 8;  // degrés
  neckwear: NeckwearId;       // cravate | noeud | echarpe | aucun
  neckColor: ColorId;
  headwear: HeadwearId;       // aucun | casquette | bonnet | paille | couronne | casque-audio
  eyewear: EyewearId;         // aucun | rondes | soleil | monocle
  prop: PropId;               // aucun | etoile | coeur | drapeau
  effects: EffectId;          // auto | aucun | etincelles | vapeur | joie
  bg: BackgroundSpec;         // { kind: 'solid'|'gradient'|'rays'|'dots', color: ColorId, color2?: ColorId }
};

export type RenderOptions = {
  size: number;               // 32–1024
  framing: 'full' | 'bust';
  shape: 'square' | 'rounded' | 'circle';
  transparent: boolean;
};
```

Les identifiants sont des **unions de littéraux dérivées de `catalog.ts`** (`as const` + `typeof X[number]`) pour qu'il y ait une seule source de vérité.

## 4. Règles du moteur

1. **Pur et synchrone** : `renderAvatarSvg(config, options): string`. Pas d'effet de bord, pas de `Math.random`, pas de `Date`.
2. **Déterminisme** : `seed → xmur3(seed) → mulberry32 → choix pondérés`. Pas de `hash << n` bricolé : chaque slot tire sa valeur dans le même flux PRNG, dans un **ordre fixe documenté**.
3. **Catalogues append-only** : on **n'insère jamais** et on **ne réordonne jamais** un élément existant d'un catalogue (sinon les avatars existants changent). On ajoute en fin de liste. Un changement cassant = nouvelle `ENGINE_VERSION` (`v: 2`) avec l'ancien moteur conservé.
4. **Identifiants SVG uniques** : tous les `id` (dégradés, clipPath) sont préfixés par un hash court de la config (`av_<hash>_grad1`) pour éviter les collisions quand plusieurs SVG sont inlinés dans la même page.
5. **Aucune interpolation de chaîne libre** : les couleurs viennent de palettes ou passent par `isHexColor()` (`/^#[0-9a-fA-F]{6}$/`).
6. **Une partie = une fonction** `(ctx: PartContext) => string` ≤ 40 lignes, qui ne dessine que dans ses propres coordonnées d'ancres (voir `03`).
7. **Ordre des couches** (de l'arrière vers l'avant) — constante `LAYER_ORDER` :
   `background → shadow → arms-back → legs → body → neckwear → arms-front → head-base → ears → cheeks → brows → eyes → mouth → eyewear → headwear → props → effects`.

## 5. Format du `code` d'avatar

`v1.` + base64url(JSON compact de `AvatarConfig` avec clefs courtes) — ≈ 60–90 caractères.
`decodeConfig(code)` : parse → **zod strict** → renvoie `AvatarConfig | null`. Jamais d'exception non gérée. Si invalide → l'API retombe sur `seed` ou renvoie 400.

## 6. Conventions de code (non négociables)

- Composants ≤ **50 lignes**, pages ≤ **120 lignes**.
- **Zéro `any`**, zéro `as` non justifié, zéro `// @ts-ignore`.
- Séparation stricte : `components` / `hooks` / `services` / `store` / `types`.
- TSDoc **en français** sur toute fonction exportée + un `README.md` court par dossier de feature.
- `next/font`, `next/image` pour les images **raster** uniquement (les SVG de l'API s'affichent avec `<img>` classique).
- Imports triés, pas d'import circulaire (vérifier avec `madge` ou `eslint-plugin-import`).
- Pas de `console.log` committé.

## 7. Décisions d'affichage côté React

- Le composant `<AvatarImage />` affiche l'avatar via **`<img src="data:image/svg+xml;utf8,…">`** (ou l'URL de l'API), **jamais** via `dangerouslySetInnerHTML` : cela isole les `id` SVG et élimine tout risque XSS.
- Le studio calcule le SVG **côté client** avec le moteur (aperçu instantané, 0 requête) et construit l'URL d'API en parallèle pour la copie.
