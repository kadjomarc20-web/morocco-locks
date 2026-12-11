import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { salon } from "@/content/salon";

export const metadata: Metadata = { title: `Admin — ${salon.nom}`, robots: { index: false, follow: false } };

export default function AdminRacine({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) {
    return (
      <main className="mx-auto max-w-lg px-5 py-24">
        <h1 className="font-titre text-3xl">Supabase n&apos;est pas encore branché</h1>
        <p className="mt-3 text-encre-douce">Le site public fonctionne avec les données de démonstration. Pour activer l&apos;admin, renseignez le fichier <code>.env.local</code> (voir docs/04-supabase.md), puis relancez le site.</p>
      </main>
    );
  }
  return children;
}
