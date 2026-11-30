# Avatar Engine

Moteur de génération d'avatars mascotte en TypeScript pur, sans aucune dépendance React ou Next.js.

## Responsabilités

- Définir les catalogues de personnalisation (`catalog.ts`, strictement append-only).
- Convertir une chaîne `seed` en configuration déterministe (`seed-to-config.ts`).
- Encoder et décoder les configurations courtes (`config-code.ts`, format `v1.<base64url>`).
- Valider les configurations et paramètres d'API via Zod (`schema.ts`).
- Générer le SVG final de manière pure et synchrone (`render.ts`, `parts/*`).
