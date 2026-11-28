import { requireAdmin } from "@/lib/admin/auth";
import { FormProduit } from "@/components/admin/FormProduit";

export default async function NouveauProduit() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-6 font-titre text-3xl">Nouveau produit</h1>
      <FormProduit />
    </>
  );
}
