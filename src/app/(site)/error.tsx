"use client";

import { Button } from "@/components/ui/Button";

export default function Erreur({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-md px-5 py-32 text-center">
      <h1 className="font-titre text-4xl">Oups, la page ne s&apos;affiche pas</h1>
      <p className="mt-3 text-encre-douce">Réessayez dans un instant, ou écrivez-nous sur WhatsApp.</p>
      <Button type="button" onClick={reset} className="mt-8">Réessayer</Button>
    </div>
  );
}
