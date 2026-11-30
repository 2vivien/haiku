import sharp from 'sharp';

/**
 * Convertit une chaîne SVG en image PNG raster via `sharp`.
 * La dimension est strictement bornée entre 32 et 1024 px pour protéger la mémoire.
 * @param svg Chaîne SVG générée par le moteur.
 * @param size Largeur/hauteur cible en pixels (32–1024).
 * @returns Tampon binaire PNG.
 */
export async function svgToPng(svg: string, size: number): Promise<Buffer> {
  const boundedSize = Math.min(1024, Math.max(32, Math.round(size)));
  return sharp(Buffer.from(svg, 'utf-8'), { limitInputPixels: 2048 * 2048 })
    .resize(boundedSize, boundedSize)
    .png({ compressionLevel: 9 })
    .toBuffer();
}
