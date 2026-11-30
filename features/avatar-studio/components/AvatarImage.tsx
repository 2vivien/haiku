'use client';

interface AvatarImageProps {
  svg: string;
  alt: string;
  size: number;
  className?: string;
}

/** Affiche un SVG généré via `<img>` encodé en data URI (sans `dangerouslySetInnerHTML`). */
export function AvatarImage({ svg, alt, size, className = '' }: AvatarImageProps) {
  const src = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      draggable={false}
      className={`select-none block ${className}`}
    />
  );
}
