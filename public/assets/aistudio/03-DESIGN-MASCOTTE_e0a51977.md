# 03 — Design de la mascotte

Référence visuelle : `docs/reference/pose.jpeg` (planche de 6 poses/expressions). **L'agent doit regarder cette image avant d'écrire une seule ligne de SVG.**

## 1. Description du personnage

Petite créature type chat/grenouille douce, **orange-jaune**, style cartoon 3D lisse :
- **Tête** : très large et aplatie (plus large que haute), coins fortement arrondis, légèrement plus grosse que le corps.
- **Oreilles** : deux petites bosses arrondies sur le haut de la tête, aux extrémités du crâne.
- **Sourcils** : deux petits traits arrondis orange plus foncé au-dessus des yeux.
- **Corps** : court, capsule arrondie, sans cou visible.
- **Bras** : boudins courts et arrondis, sans doigts détaillés (le pouce est un petit bump).
- **Jambes** : deux petits cylindres courts avec pieds arrondis.
- **Cravate** : orange vif, toujours présente par défaut, nœud petit + lame en losange.
- **Ombre** : ellipse beige au sol.
- **Shading** : dégradé vertical clair (haut) → plus saturé (bas), léger ombrage sous la tête sur le torse.

## 2. Palette (valeurs de départ, à affiner à l'œil)

| Rôle | Hex |
|---|---|
| Corps – clair | `#FFC22E` |
| Corps – base | `#FFAA1D` |
| Corps – ombre | `#F28C0F` |
| Sourcils | `#F26B1D` |
| Cravate | `#FF7A1A` (ombre `#E8590C`) |
| Yeux | `#1B1B1B`, reflets `#FFFFFF` |
| Bouche – intérieur | `#C8283A`, langue `#FF6F7D` |
| Joues (fâché) | `#FF9A52` à 80 % |
| Traits d'effet (éclats, vapeur, mouvement) | `#1F4E47` |
| Fond de la planche | `#FBF7EA` |
| Ombre au sol | `#E6DFD0` |

### Variantes de couleur de corps (slot `skin`, catalogue append-only)

`mangue` (défaut, ci-dessus), `citron`, `menthe`, `ciel`, `rose`, `lavande`, `cacao`, `neige`.
Chaque skin = trio `{ light, base, shade }` + une couleur de sourcils assortie. Les dégradés sont calculés à partir de ce trio.

## 3. Repère de dessin

- `viewBox="0 0 400 400"`, personnage centré sur x = 200.
- Cadrage **full** : viewBox complet.
- Cadrage **bust** (photo de profil) : `viewBox="70 40 260 260"` → tête + cravate + haut du torse. **C'est le cadrage par défaut pour les avatars ronds.**
- Forme : `square` (rien), `rounded` (rx 18 %), `circle` → `clipPath` circulaire sur le viewBox courant.

### Ancres (coordonnées de référence, l'agent peut les ajuster d'au plus ±8 px après comparaison à l'image, puis les **fige** dans `anchors.ts`)

| Ancre | x, y |
|---|---|
| Centre de la tête | 200, 150 |
| Tête (largeur × hauteur) | 250 × 170, rx 70 |
| Oreille gauche / droite (centre) | 125, 72 / 275, 72 (rayon ≈ 30) |
| Œil gauche / droit | 160, 150 / 240, 150 |
| Sourcil gauche / droit | 158, 120 / 242, 120 |
| Bouche (centre) | 200, 188 |
| Joues | 135, 185 / 265, 185 |
| Pivot d'inclinaison de la tête | 200, 215 |
| Torse (capsule) | centre 200, 285 — 92 × 110 |
| Nœud de cravate | 200, 238 |
| Épaule gauche / droite | 160, 250 / 240, 250 |
| Pieds (centres) | 175, 352 / 225, 352 |
| Ombre au sol | 200, 366 — rx 70, ry 10 |

## 4. Expressions (6, d'après la planche)

| id | Yeux | Sourcils | Bouche | Extras |
|---|---|---|---|---|
| `joyeux` | grands ronds noirs, 2 reflets blancs (grand + petit), blanc de l'œil visible | levés | grande bouche ouverte, intérieur rouge + langue rose | petits traits de mouvement |
| `content` | arcs fermés « ^ ^ » | levés | sourire ouvert moyen | croix « × » décoratives de chaque côté de la tête |
| `cool` | traits à demi fermés (paupières) | normaux | petit sourire fin courbé | — |
| `wow` | yeux blancs avec **étoile à 4 branches** orange | levés | bouche ovale ouverte (rouge) | éclats/étoiles en pointillé autour |
| `confiant` | grands ronds noirs, 1 reflet | normaux | large sourire fermé (courbe) | — |
| `fache` | chevrons « > < » épais | froncés vers le centre | bouche ondulée serrée | **joues orange ronds** + 2 nuages de vapeur au-dessus de la tête + petits traits de colère |

## 5. Poses (6, bras indépendants de l'expression)

| id | Bras gauche | Bras droit |
|---|---|---|
| `salut` | levé, main qui salue | le long du corps |
| `hanches` | main sur la hanche | main sur la hanche |
| `pointer` | tendu en pointant (poing) | le long du corps |
| `bras-tendu` | tendu sur le côté | le long du corps |
| `pouce` | levé avec pouce visible | le long du corps |
| `poings` | poing fermé sur le côté | poing fermé sur le côté |

Le corps/jambes ne changent pas entre poses (sauf option « saut » prévue plus tard, non implémentée en v1).

## 6. Accessoires (Snoovatar-like)

| Slot | Valeurs (ordre = ordre du catalogue, append-only) |
|---|---|
| `neckwear` | `cravate`, `noeud`, `echarpe`, `aucun` |
| `headwear` | `aucun`, `casquette`, `bonnet`, `paille`, `couronne`, `casque-audio` |
| `eyewear` | `aucun`, `rondes`, `soleil`, `monocle` |
| `prop` | `aucun`, `etoile`, `coeur`, `drapeau` |
| `effects` | `auto` (déduit de l'expression), `aucun`, `etincelles`, `vapeur`, `joie` |
| `bg.kind` | `solid`, `gradient`, `rays`, `dots` |

Palette de couleurs d'accessoires/fond (`ColorId`) : 12 couleurs, dont `#FF4500`, `#0079D3`, `#46D160`, `#FFB000`, `#7193FF`, `#FF66AC`, `#00A896`, `#9B5DE5`, `#F4511E`, `#1E88E5`, `#43A047`, `#8E24AA`.

Chaque accessoire de tête doit **épouser** les oreilles : les couvre-chefs ont un trou/éclipse pour laisser passer les oreilles (ou les cachent proprement), sans jamais déborder du viewBox en cadrage `bust`.

## 7. Génération aléatoire (pondérations)

- `expression` : joyeux 22 %, content 22 %, confiant 22 %, cool 14 %, wow 12 %, fache 8 %.
- `pose` : uniforme.
- `tilt` : 0 → 40 %, ±4 → 20 % chacun, ±8 → 10 % chacun.
- `headwear` / `eyewear` / `prop` : `aucun` à 60 %, le reste réparti.
- `neckwear` : `cravate` 70 %.
- `skin` : `mangue` 35 %, autres répartis.
- `bg` : toujours une couleur de la palette (jamais la même que la cravate).
- **Règle de cohérence** : `fache` + `couronne` autorisé ; `fache` + `monocle` interdit (retirer l'accessoire par règle déterministe, pas par nouveau tirage).

## 8. Qualité visuelle attendue

- Contours **sans trait noir** (formes pleines + dégradés), comme la référence.
- Lisse : aucun angle vif sur le corps (utiliser `rx`, courbes de Bézier).
- Lisible à 32 px (en cadrage bust) : yeux et sourire toujours distinguables.
- Poids SVG final < 12 Ko.
