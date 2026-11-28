import { NavAdmin } from "@/components/admin/NavAdmin";

export default function PanneauAdmin({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavAdmin />
      <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
    </>
  );
}
