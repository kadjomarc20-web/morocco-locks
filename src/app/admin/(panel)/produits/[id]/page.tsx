import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { estUuid, lireProduit } from "@/lib/admin/data";
import { supprimerProduit } from "@/app/admin/actions/produits";
import { FormProduit } from "@/components/admin/FormProduit";
import { BoutonSupprimer } from "@/components/admin/BoutonSupprimer";

export default async function ModifierProduit({ params }: { params: Promise<{ id: string }> }) {
  const sb = await requireAdmin();
  const { id } = await params;
  const produit = estUuid(id) ? await lireProduit(sb, id) : null;
  if (!produit) notFound();
  return (
    <>
      <h1 className="mb-6 font-titre text-3xl">Modifier « {produit.nom} »</h1>
      <FormProduit produit={produit} />
      <div className="mt-6"><BoutonSupprimer action={supprimerProduit.bind(null, produit.id)} nom={produit.nom} /></div>
    </>
  );
}
