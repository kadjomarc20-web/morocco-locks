/** Message d'erreur sous un champ (relié au champ par aria-describedby, voir hooks/useErreurs). */
export function ErreurChamp({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={id} role="alert" className="mt-1 block text-sm font-semibold text-red-700 dark:text-red-300">
      {message}
    </span>
  );
}
