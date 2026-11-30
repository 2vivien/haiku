# Avatar API

Façade HTTP de génération et diffusion des avatars mascotte en SVG et PNG.

## Responsabilités

- Valider les paramètres de requête via les schémas Zod de `avatar-engine` (`handler.ts`).
- Calculer l'ETag déterministe à partir de l'URL normalisée et de `ENGINE_VERSION` (`handler.ts`).
- Convertir le SVG en PNG via `sharp` avec bornes strictes de taille (`png.ts`).
- Appliquer les en-têtes de cache `immutable` et de sécurité (`headers.ts`).
- Limiter le débit sur les rendus PNG coûteux en CPU (`rate-limit.ts`).
