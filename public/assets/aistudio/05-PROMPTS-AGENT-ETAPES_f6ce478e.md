# 05 — Prompts à donner à l'agent (étape par étape)

> Copie-colle **un seul bloc à la fois**. Entre deux étapes : lance la checklist de l'étape, corrige, committe (`git commit`), puis passe à la suivante.

---

## 🔹 Prompt système commun (à coller au début de CHAQUE étape)

```text
Tu es un ingénieur senior TypeScript/Next.js. Tu travailles sur « Mascotte Studio », un générateur d'avatars façon Snoovatar.

AVANT TOUTE ACTION :
1. Lis docs/01-CAHIER-DES-CHARGES.md et docs/02-ARCHITECTURE.md en entier.
2. Lis les autres fichiers docs/ cités dans l'étape.
3. Regarde docs/reference/pose.jpeg si l'étape touche au dessin.

RÈGLES NON NÉGOCIABLES :
- Composants ≤ 50 lignes, pages ≤ 120 lignes, zéro `any`, zéro @ts-ignore.
- Séparation components / hooks / services / store / types.
- TSDoc en français sur chaque fonction exportée ; un README.md court par dossier de feature.
- features/avatar-engine = TypeScript pur, aucun import React/Next.
- Aucune interpolation de donnée utilisateur brute dans le SVG (liste blanche uniquement).
- Catalogues append-only : on n'insère ni ne réordonne jamais.
- EN CAS DE DOUTE sur un module ou une pratique : fais une recherche web, choisis la meilleure option actuelle, justifie en 2 lignes. Ne devine pas une API de mémoire.
- Ne fais QUE l'étape demandée. Ne code pas les étapes suivantes.

À LA FIN : exécute `npm run lint`, `npx tsc --noEmit`, `npm test` ; corrige tout ; puis coche la checklist de l'étape et affiche un résumé (fichiers créés, décisions, points ouverts).
```

---

## Étape 0 — Initialisation du projet

```text
[Prompt système commun]

ÉTAPE 0 — Initialiser le projet.

1. Crée le projet Next.js (App Router, TypeScript, Tailwind, ESLint, dossier src/, alias @/*) nommé « mascotte-generator ». Utilise la dernière version stable : vérifie-la d'abord.
2. Active `strict: true` ainsi que `noUncheckedIndexedAccess` dans tsconfig.
3. Installe : zod, zustand, framer-motion, @tabler/icons-react, sharp, vitest, @vitest/coverage-v8, et initialise shadcn/ui (composants : button, tabs, input, toggle-group, tooltip, sonner).
4. Ajoute les scripts : `test`, `test:watch`, `typecheck`, `lint`.
5. Configure ESLint pour : interdire `any` explicite, `no-console`, max-lines (50 pour components/*, 120 pour app/**/page.tsx), imports sans cycle.
6. Crée l'arborescence vide de docs/02-ARCHITECTURE.md §2 (avec un README.md court dans chaque feature).
7. Configure next/font (une police ronde et amicale pour le studio), un thème sombre orange/crème dans globals.css (variables CSS).
8. Vérifie que `npm run dev` démarre.

Critères : voir « Checklist Étape 0 » ci-dessous.
```

**Checklist Étape 0**
- [ ] `npm run dev`, `lint`, `typecheck`, `test` passent (même avec 0 test)
- [ ] Arborescence conforme à `02` §2
- [ ] Règles ESLint de taille de fichier actives (tester en dépassant volontairement)
- [ ] `docs/` et `docs/reference/pose.jpeg` présents

---

## Étape 1 — Types, catalogue, PRNG, seed → config, code

```text
[Prompt système commun]
Lis aussi docs/03-DESIGN-MASCOTTE.md (sections 2, 4, 5, 6, 7).

ÉTAPE 1 — Cœur logique du moteur (aucun dessin SVG ici).

Dans src/features/avatar-engine/ crée :
1. catalog.ts : toutes les listes `as const` (skins avec trios light/base/shade, expressions, poses, tilts, neckwear, headwear, eyewear, props, effects, bg kinds, palette de 12 couleurs) + ENGINE_VERSION = 1. Commentaire en tête : « APPEND-ONLY ».
2. types.ts : AvatarConfig, RenderOptions, unions dérivées du catalogue.
3. prng.ts : xmur3(seed) + mulberry32. Fonctions pickWeighted, pickUniform, chance.
4. seed-to-config.ts : seedToConfig(seed: string): AvatarConfig, avec les pondérations et la règle de cohérence de docs/03 §7. Ordre de tirage des slots figé et documenté en TSDoc.
5. schema.ts : schémas zod (AvatarConfigSchema strict, RequestParamsSchema pour l'API, avec coercition de types et messages d'erreur listant les valeurs valides).
6. config-code.ts : encodeConfig / decodeConfig (`v1.` + base64url JSON à clefs courtes), jamais d'exception non gérée.
7. Tests vitest : 
   - même seed → même config (100 seeds)
   - répartition des 6 expressions sur 5000 seeds proche des pondérations (±3 pts)
   - seeds « alice », « bob », « user_1 » → snapshots figés (si ce test casse un jour, c'est qu'on a cassé les avatars existants)
   - encode/decode aller-retour ; decode d'entrées malformées/malveillantes → null
   - toutes les couleurs sortant du moteur matchent /^#[0-9A-F]{6}$/i

Aucun import React/Next. Aucun `any`.
```

**Checklist Étape 1**
- [ ] Tests verts, snapshots committés
- [ ] Un seul flux PRNG, ordre des slots documenté
- [ ] `decodeConfig('n\'importe quoi')` renvoie `null`
- [ ] Aucun usage de `Math.random` / `Date` dans `avatar-engine`

---

## Étape 2 — Squelette de rendu + corps/tête/oreilles/ombre/fond

```text
[Prompt système commun]
Lis aussi docs/03-DESIGN-MASCOTTE.md en entier. Regarde attentivement docs/reference/pose.jpeg.

ÉTAPE 2 — Rendu statique de base (pose neutre, expression « confiant » fixe pour l'instant).

1. anchors.ts : les ancres de docs/03 §3 en constantes typées (une seule source de vérité).
2. svg-utils.ts : helpers (attr() qui échappe, g(), id préfixé par hash de config, linearGradient()).
3. render.ts : renderAvatarSvg(config, options) → string. Gère viewBox (full/bust), forme (square/rounded/circle via clipPath avec id préfixé), transparent, `size`, et assemble les couches dans l'ordre LAYER_ORDER de docs/02 §4.7. Les couches pas encore codées renvoient ''.
4. parts/background.ts (solid, gradient, rays, dots), shadow.ts, body.ts (torse + dégradé du skin), legs.ts, head.ts (tête large + ombre sous la tête), ears.ts.
5. Mets en place un script `npm run preview:svg` qui écrit 12 avatars (seeds fixes) dans /tmp/preview/*.svg et une page contact-sheet.html pour les voir.
6. Tests : le SVG est bien formé (parse XML), contient un seul <svg>, poids < 6 Ko à ce stade, deux rendus de configs différentes n'ont jamais d'id en commun.

Objectif visuel : la silhouette (tête large, 2 oreilles rondes, corps capsule, couleurs et dégradé) doit déjà être reconnaissable par rapport à la planche de référence.
```

**Checklist Étape 2**
- [ ] `preview:svg` produit des SVG valides ouvrables dans un navigateur
- [ ] Silhouette fidèle à la référence (tête plus large que haute, oreilles en bosses)
- [ ] Les 3 formes et les 2 cadrages fonctionnent
- [ ] Les `id` SVG sont préfixés

---

## Étape 3 — Visage : sourcils, yeux, bouche, joues, effets

```text
[Prompt système commun]
Lis aussi docs/03-DESIGN-MASCOTTE.md §4 (tableau des 6 expressions). Regarde docs/reference/pose.jpeg : une ligne = une expression, reproduis chaque visage.

ÉTAPE 3 — Les 6 expressions.

1. parts/brows.ts, eyes.ts, mouth.ts, cheeks.ts, effects.ts : une fonction par partie, un switch exhaustif sur ExpressionId (vérification d'exhaustivité par `never`).
2. Branche l'inclinaison de tête (rotate autour du pivot) sur le groupe tête + visage + oreilles.
3. effects `auto` : content → croix « × », wow → éclats, fache → 2 nuages de vapeur + traits de colère, joyeux/cool/confiant → traits de mouvement légers. Les effets ne sortent jamais du viewBox en cadrage `full` ; en `bust`, ils sont simplifiés/masqués s'ils sortent.
4. Mets à jour le contact-sheet : une grille 6 expressions × 3 tilts.
5. Tests : pour chaque expression, le SVG contient les éléments attendus (ex. fache → joues + vapeur) ; aucun id dupliqué.

Compare visuellement chaque expression à la planche. Corrige jusqu'à ce que chacune soit identifiable sans légende.
```

**Checklist Étape 3**
- [ ] 6 expressions reconnaissables
- [ ] Lisible à 32 px en cadrage bust (tester)
- [ ] Inclinaison de tête sans décrochage des oreilles
- [ ] Switch exhaustif (ajouter une expression fait échouer tsc tant qu'elle n'est pas gérée)

---

## Étape 4 — Poses (bras) + cravate / tour de cou

```text
[Prompt système commun]
Lis aussi docs/03-DESIGN-MASCOTTE.md §5 et §6 (neckwear).

ÉTAPE 4 — Bras et tenue.

1. parts/arms.ts : 6 poses (salut, hanches, pointer, bras-tendu, pouce, poings). Chaque pose renvoie { back: string, front: string } pour gérer l'ordre des couches. Bras en « boudins » arrondis (path avec stroke-linecap round ou formes pleines), sans trait noir.
2. parts/neckwear.ts : cravate (nœud + lame losange, couleur `neckColor`, ombre plus foncée), noeud papillon, écharpe, aucun. La cravate se superpose au torse sans dépasser.
3. Contact-sheet : 6 poses × 4 neckwear.
4. Tests : chaque pose × chaque neckwear produit un SVG valide, < 9 Ko.

Reproduis fidèlement les 6 poses de la planche. Vérifie que le bras levé (salut/pouce) ne sort pas du viewBox full.
```

**Checklist Étape 4**
- [ ] 6 poses fidèles
- [ ] 4 neckwear propres
- [ ] Aucune combinaison pose × neckwear × expression ne produit d'artefact (script de balayage exhaustif des combinaisons + rendu en PNG pour contrôle visuel d'un échantillon)

---

## Étape 5 — Accessoires + comparaison visuelle automatisée

```text
[Prompt système commun]
Lis aussi docs/03-DESIGN-MASCOTTE.md §6 et §8.

ÉTAPE 5 — Accessoires et finition visuelle.

1. parts/headwear.ts (casquette, bonnet, paille, couronne, casque-audio), eyewear.ts (rondes, soleil, monocle), props.ts (étoile, cœur, drapeau, tenus dans la main de la pose si pertinent, sinon flottants proprement).
2. Règles de compatibilité (docs/03 §7) appliquées dans seed-to-config (ex. fache + monocle) — sans modifier l'ordre de tirage existant.
3. Script `npm run compare` : utilise Playwright (MCP ou lib) pour rendre 6 avatars (1 par expression/pose de la planche) et les afficher côte à côte avec docs/reference/pose.jpeg. Prends des captures dans /tmp/compare/ et analyse-les toi-même.
4. Itère jusqu'à ce que les 6 avatars soient visuellement proches de la référence (proportions, couleurs, dégradés, expressions). Liste honnêtement les écarts restants dans docs/NOTES-DESIGN.md.
5. Test de poids : 1000 seeds aléatoires → tous < 12 Ko, tous XML valides, aucun NaN/undefined dans le SVG (regex).

Ne modifie pas les catalogues existants (append-only).
```

**Checklist Étape 5**
- [ ] Accessoires épousent les oreilles, aucun débordement en bust
- [ ] 1000 seeds : valides, < 12 Ko, sans `NaN` / `undefined`
- [ ] Captures de comparaison analysées, écarts documentés
- [ ] Snapshots de l'étape 1 inchangés (les avatars existants n'ont pas bougé pour les slots hérités)

> ⚠️ Si la fidélité te déçoit ici : passe à la **voie pro** (README, « Attention : l'art ») — remplace les fichiers de `parts/` par des tracés exportés de Figma, le moteur ne change pas.

---

## Étape 6 — API

```text
[Prompt système commun]
Lis aussi docs/04-API-ET-STUDIO.md §1 en entier.

ÉTAPE 6 — Route GET /api/avatar.

1. src/features/avatar-api/handler.ts : logique pure et testable (Request → Response) : parse + valide avec RequestParamsSchema (zod, liste blanche), résout seed/code/overrides, normalise l'URL, calcule l'ETag, gère If-None-Match → 304, rend SVG ou PNG.
2. png.ts : conversion SVG → PNG via sharp, taille bornée 32–1024, runtime nodejs.
3. headers.ts : tous les headers de docs/04 §1 (cache immutable, nosniff, CSP, CORP, CORS).
4. src/app/api/avatar/route.ts : fine façade (≤ 15 lignes) qui appelle le handler. `export const runtime = 'nodejs'`. Vérifie dans la documentation Next.js actuelle la signature exacte des Route Handlers de la version installée.
5. Erreurs 400 : JSON { error, details } sans écho brut des entrées ; 500 générique sans stack.
6. Tests d'intégration (vitest, appels directs au handler) : 200 svg, 200 png (signature PNG 89 50 4E 47), 304 avec ETag, 400 pour seed trop long / size hors bornes / expression inconnue / code invalide, déterminisme (2 appels = mêmes octets), headers présents.
7. Teste en vrai avec `curl -i` et affiche les résultats.

Aucun appel réseau sortant. Aucun Math.random.
```

**Checklist Étape 6**
- [ ] `curl -i "localhost:3000/api/avatar?seed=alice"` → SVG, headers conformes
- [ ] `...&format=png&size=256` → PNG valide
- [ ] Injection : `seed=<script>`, `expression=x" onload="…`, `bgColor=red;}` → 400 ou valeur neutralisée, jamais reflétée dans le SVG
- [ ] 304 fonctionnel
- [ ] Route ≤ 15 lignes

---

## Étape 7 — Studio visuel

```text
[Prompt système commun]
Lis aussi docs/04-API-ET-STUDIO.md §2 en entier.

ÉTAPE 7 — Studio.

1. Store Zustand (features/avatar-studio/store) : config, options, locks, actions (setSeed, randomize, setSlot, toggleLock, setOption).
2. Hooks : useAvatarSvg (mémoïsé, appelle le moteur côté client), useCopy (clipboard + toast), useDownload (SVG et PNG — le PNG passe par l'API).
3. services/buildAvatarUrl.ts : construit l'URL d'API normalisée (même logique que le handler, partagée via avatar-engine/schema).
4. Composants listés dans docs/04 §2 (chacun ≤ 50 lignes). AvatarImage affiche via <img src="data:image/svg+xml…"> — JAMAIS dangerouslySetInnerHTML.
5. app/page.tsx ≤ 120 lignes : assemble le studio. Design soigné aux couleurs de la mascotte (orange/crème, thème sombre), responsive, animations Framer Motion sobres, Tabler Icons.
6. Galerie de 24 seeds + bouton Regénérer.
7. Vérifie avec Playwright : 1) clic sur Aléatoire change l'avatar, 2) verrouiller « expression » puis Aléatoire garde l'expression, 3) la copie de l'URL fournit une URL qui, ouverte, renvoie le même avatar que l'aperçu, 4) navigation clavier sur les vignettes. Fais des captures desktop (1440) et mobile (390).

Aucun layout shift. Aucun `any`.
```

**Checklist Étape 7**
- [ ] Les 4 scénarios Playwright passent
- [ ] Aperçu client === rendu de l'API pour la même config (comparer les chaînes SVG)
- [ ] Mobile utilisable à une main
- [ ] Lighthouse accessibilité ≥ 95

---

## Étape 8 — Durcissement, perf, déploiement, intégration

```text
[Prompt système commun]
Lis aussi docs/06-VERIFICATION-ET-LIVRAISON.md en entier.

ÉTAPE 8 — Finalisation.

1. Exécute la checklist sécurité (20 points de docs/06 §2), corrige ce qui échoue, documente chaque point dans docs/AUDIT-SECURITE.md avec « OK / corrigé / non applicable » + preuve.
2. Mesure perf : temps de génération SVG (moyenne sur 1000 seeds), PNG, poids moyen ; ajoute un test de non-régression sur les seuils.
3. Ajoute un rate limiting léger SEULEMENT pour le format PNG si pertinent (recherche web : meilleure option compatible Vercel) ; le SVG reste servi par le CDN.
4. README.md racine : installation, API, exemples <img>, composant React d'intégration, politique de versions (append-only), comment ajouter un élément au catalogue.
5. Prépare le déploiement Vercel (variables d'env si besoin, vercel.json si utile) et liste les étapes.
6. Écris docs/INTEGRATION.md : 3 exemples (HTML <img>, React/Next.js, React Native avec PNG), + recommandation de stocker uniquement `seed` ou `code` en base.

Ne change aucun rendu existant.
```

**Checklist Étape 8** → voir `06`.
