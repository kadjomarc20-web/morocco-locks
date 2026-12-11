import { headers } from "next/headers";
import { FormConnexion } from "@/components/admin/FormConnexion";
import { Logo } from "@/components/layout/Logo";
import { turnstileSiteKey } from "@/lib/turnstile";

export default async function Connexion({ searchParams }: { searchParams: Promise<{ refus?: string }> }) {
  const [{ refus }, h] = await Promise.all([searchParams, headers()]);
  return (
    <main className="motif-tresse grid min-h-dvh place-items-center bg-fond-rose px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-2">
          <Logo />
          <h1 className="font-titre text-3xl">Espace salon</h1>
          {refus && <p className="text-sm text-red-700 dark:text-red-300">Ce compte n&apos;a pas accès à l&apos;admin.</p>}
        </div>
        <FormConnexion turnstileSiteKey={turnstileSiteKey} nonce={h.get("x-nonce") ?? undefined} />
      </div>
    </main>
  );
}
