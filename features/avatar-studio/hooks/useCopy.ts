import { useCallback } from 'react';

/**
 * Fournit une action de copie dans le presse-papiers avec notification utilisateur.
 * @param onNotify Callback déclenché avec le message de confirmation.
 * @returns Fonction `copyText(text, label)`.
 */
export function useCopy(onNotify: (message: string) => void) {
  return useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        onNotify(`${label} copié dans le presse-papiers.`);
      } catch {
        onNotify('Impossible de copier automatiquement.');
      }
    },
    [onNotify],
  );
}
