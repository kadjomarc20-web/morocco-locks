import { requireAdmin } from "@/lib/admin/auth";
import { lireInfos } from "@/lib/admin/data";
import { FormInfos } from "@/components/admin/FormInfos";

export default async function AdminInfos() {
  const sb = await requireAdmin();
  const infos = await lireInfos(sb);
  return (
    <>
      <h1 className="mb-6 font-titre text-3xl">Infos & annonce</h1>
      <FormInfos infos={infos} />
    </>
  );
}
