import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { estUuid, lireCoiffure } from "@/lib/admin/data";
import { supprimerCoiffure } from "@/app/admin/actions/coiffures";
import { FormCoiffure } from "@/components/admin/FormCoiffure";
import { BoutonSupprimer } from "@/components/admin/BoutonSupprimer";

export default async function ModifierCoiffure({ params }: { params: Promise<{ id: string }> }) {
  const sb = await requireAdmin();
  const { id } = await params;
  const coiffure = estUuid(id) ? await lireCoiffure(sb, id) : null;
  if (!coiffure) notFound();
  return (
    <>
      <h1 className="mb-6 font-titre text-3xl">Modifier « {coiffure.nom} »</h1>
      <FormCoiffure coiffure={coiffure} />
      <div className="mt-6"><BoutonSupprimer action={supprimerCoiffure.bind(null, coiffure.id)} nom={coiffure.nom} /></div>
    </>
  );
}
