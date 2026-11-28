import { Button } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin/auth";
import { listerCoiffures } from "@/lib/admin/data";
import { basculerCoiffure } from "@/app/admin/actions/coiffures";
import { CATEGORIES } from "@/content/categories";
import { formatPrixDes } from "@/lib/prix";
import { LigneAdmin } from "@/components/admin/LigneAdmin";
import { Message } from "@/components/admin/Champ";

// /admin : la liste des coiffures, rangées par catégorie
export default async function AdminCoiffures({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const sb = await requireAdmin();
  const [coiffures, { ok }] = await Promise.all([listerCoiffures(sb), searchParams]);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-titre text-3xl">Coiffures</h1>
        <Button href="/admin/coiffures/nouvelle">+ Ajouter une coiffure</Button>
      </div>
      {ok && <div className="mt-4"><Message ok>Coiffure enregistrée : le site est à jour.</Message></div>}
      <p className="mt-2 text-sm text-encre-douce">Touchez « Visible » pour cacher une coiffure sans la supprimer.</p>
      <div className="mt-6 space-y-6">
        {CATEGORIES.map((cat) => {
          const liste = coiffures.filter((c) => c.categorie === cat.id);
          return (
            <section key={cat.id} className="rounded-2xl bg-fond-carte p-4 ombre-douce">
              <h2 className="font-titre text-xl">{cat.nom} <span className="text-sm text-encre-douce">({liste.length})</span></h2>
              {liste.length === 0 ? <p className="py-2 text-sm text-encre-douce">Aucune coiffure.</p> : (
                <ul className="divide-y divide-ligne">
                  {liste.map((c) => (
                    <LigneAdmin key={c.id} nom={c.nom} detail={formatPrixDes(c.prix_min)} image={c.image_url} visible={c.visible} enAvant={c.mis_en_avant}
                      lienModifier={`/admin/coiffures/${c.id}`} basculer={basculerCoiffure.bind(null, c.id, !c.visible)} />
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
