import { useCallback } from 'react';

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

/**
 * Fournit les fonctions de téléchargement SVG (instantané) et PNG (via l'API `/api/avatar`).
 * @param onNotify Callback déclenché après téléchargement ou erreur.
 * @returns `{ downloadSvg, downloadPng }`.
 */
export function useDownload(onNotify: (message: string) => void) {
  const downloadSvg = useCallback(
    (svg: string, seed: string) => {
      const safeName = (seed.trim() || 'mascotte').replace(/[^a-zA-Z0-9_-]/g, '_');
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      triggerBlobDownload(blob, `${safeName}.svg`);
      onNotify('Fichier SVG téléchargé.');
    },
    [onNotify],
  );

  const downloadPng = useCallback(
    async (pngUrl: string, seed: string) => {
      try {
        const res = await fetch(pngUrl);
        if (!res.ok) throw new Error('HTTP error');
        const blob = await res.blob();
        const safeName = (seed.trim() || 'mascotte').replace(/[^a-zA-Z0-9_-]/g, '_');
        triggerBlobDownload(blob, `${safeName}.png`);
        onNotify('Fichier PNG téléchargé.');
      } catch {
        onNotify('Échec du téléchargement PNG.');
      }
    },
    [onNotify],
  );

  return { downloadSvg, downloadPng };
}
