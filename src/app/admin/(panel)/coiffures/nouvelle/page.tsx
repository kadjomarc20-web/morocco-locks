import { requireAdmin } from "@/lib/admin/auth";
import { FormCoiffure } from "@/components/admin/FormCoiffure";

export default async function NouvelleCoiffure() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-6 font-titre text-3xl">Nouvelle coiffure</h1>
      <FormCoiffure />
    </>
  );
}
