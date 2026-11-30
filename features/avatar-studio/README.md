# Avatar Studio

Interface React de personnalisation et d'aperçu en direct de la mascotte.

## Responsabilités

- Gérer l'état courant (`config`, `options`, `locks`) via Zustand (`store/`).
- Générer l'aperçu SVG instantanément côté client via `avatar-engine` (`hooks/`).
- Construire les URLs normalisées de l'API `/api/avatar` (`services/`).
- Offrir des composants modulaires ≤ 50 lignes (`components/`), accessibles au clavier.
