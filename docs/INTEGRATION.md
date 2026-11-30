# Guide d'intégration

## Recommandation de stockage en base

Ne stockez **jamais** le fichier SVG ou PNG en base de données. Stockez uniquement :
- `avatarSeed` (`string`, ex. l'identifiant technique opaque `usr_94a8f2`, **jamais** un email en clair pour éviter toute fuite dans les journaux CDN/navigateurs) ;
- ou `avatarCode` (`string`, ~80 caractères, ex. `v1.eyJ2Ijox...`) lorsque l'utilisateur a personnalisé sa mascotte dans le studio.

## 1. HTML classique (`<img>` SVG)

```html
<img
  src="https://votre-domaine.vercel.app/api/avatar?seed=usr_94a8f2"
  alt="Avatar de l'utilisateur"
  width="64"
  height="64"
  loading="lazy"
/>
```

## 2. React / Next.js (`next/image` en PNG ou `<img>` en SVG)

Pour un avatar personnalisé sauvegardé via `avatarCode` avec `next/image` :

```tsx
import Image from 'next/image';

export function UserAvatar({ code }: { code: string }) {
  const src = `https://votre-domaine.vercel.app/api/avatar?code=${encodeURIComponent(code)}&format=png&size=256`;
  return (
    <Image
      src={src}
      alt="Avatar mascotte"
      width={64}
      height={64}
      referrerPolicy="no-referrer"
    />
  );
}
```

## 3. React Native (PNG obligatoire)

```tsx
import { Image } from 'react-native';

export function MascotAvatar({ seed }: { seed: string }) {
  return (
    <Image
      source={{
        uri: `https://votre-domaine.vercel.app/api/avatar?seed=${encodeURIComponent(seed)}&format=png&size=256`,
      }}
      style={{ width: 64, height: 64, borderRadius: 32 }}
    />
  );
}
```
