# Notes de design — Comparaison avec la planche de référence

Comparaison entre le moteur SVG (`features/avatar-engine/parts/*`) et la planche `pose_83cf4e01.jpeg` :

## Points fidèles
- **Silhouette générale** : tête large et arrondie à joues pleines, deux oreilles en bosses fusionnées au crâne via un dégradé vertical commun (`userSpaceOnUse`).
- **Palette & volume** : dégradé `#FFC22E → #FFAA1D → #F28C0F` sans contour noir, ombre portée sous le menton et ellipse beige au sol.
- **6 expressions** : grands yeux brillants (`joyeux`, `confiant`), arcs fermés + croix `×` (`content`), yeux mi-clos (`cool`), étoiles blanches/oranges + étincelles (`wow`), chevrons `> <` + joues corail + nuages de vapeur (`fache`).
- **6 poses** : bras en boudins arrondis (`salut`, `hanches`, `pointer`, `bras-tendu`, `pouce`, `poings`) avec cravate orange par défaut.

## Écarts documentés en v1
- **Jambes statiques** : sur la planche, la pose `pouce` effectue un léger saut ; conformément au cahier des charges (`03-DESIGN-MASCOTTE.md` §5), les jambes restent posées au sol en v1 pour garantir un centrage constant entre toutes les combinaisons.
- **Texturation 3D** : le rendu vectoriel pur privilégie des dégradés linéaires légers (< 6 Ko en moyenne) plutôt que des filtres de bruit/grain raster afin de respecter la contrainte de taille (< 12 Ko) et de vitesse (< 5 ms).
