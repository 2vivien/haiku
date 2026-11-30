import { StudioWorkspace } from '@/features/avatar-studio/components/StudioWorkspace';

/** Page principale du studio de création et d'export d'avatars mascotte. */
export default function HomePage() {
  return (
    <StudioWorkspace
      hero={
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF5E8] text-balance">
            Générateur d&apos;avatars mascotte
          </h1>
          <p className="text-sm text-[#A99F8E] max-w-2xl">
            Même seed, même avatar pour toujours. Personnalisez chaque attribut ou exportez une URL SVG/PNG prête pour vos balises img.
          </p>
        </div>
      }
    />
  );
}
