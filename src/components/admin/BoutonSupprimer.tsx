"use client";

/** Supprimer définitivement, après confirmation. `action` est déjà liée à l'élément. */
export function BoutonSupprimer({ action, nom }: { action: () => Promise<void>; nom: string }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`Supprimer définitivement « ${nom} » ? Pour la cacher seulement, décochez « Visible ».`)) e.preventDefault();
      }}
    >
      <button type="submit" className="min-h-11 cursor-pointer text-sm font-semibold text-red-700 underline dark:text-red-300">Supprimer « {nom} »</button>
    </form>
  );
}
