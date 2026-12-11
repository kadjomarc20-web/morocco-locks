import { Button } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin/auth";
import { listerProduits } from "@/lib/admin/data";
import { basculerProduit } from "@/app/admin/actions/produits";
import { formatPrix } from "@/lib/prix";
import { LigneAdmin } from "@/components/admin/LigneAdmin";
import { Message } from "@/components/admin/Champ";

export default async function AdminProduits({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const sb = await requireAdmin();
  const [produits, { ok }] = await Promise.all([listerProduits(sb), searchParams]);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-titre text-3xl">Produits & mèches</h1>
        <Button href="/admin/produits/nouveau">+ Ajouter un produit</Button>
      </div>
      {ok && <div className="mt-4"><Message ok>Produit enregistré : le site est à jour.</Message></div>}
      <section className="mt-6 rounded-2xl bg-fond-carte p-4 ombre-douce">
        {produits.length === 0 ? <p className="py-2 text-sm text-encre-douce">Aucun produit pour l&apos;instant.</p> : (
          <ul className="divide-y divide-ligne">
            {produits.map((p) => (
              <LigneAdmin key={p.id} nom={p.nom} detail={`${formatPrix(p.prix)}${p.en_stock ? "" : " · rupture"}`} image={p.image_url} visible={p.visible} enAvant={p.mis_en_avant}
                lienModifier={`/admin/produits/${p.id}`} basculer={basculerProduit.bind(null, p.id, !p.visible)} />
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
