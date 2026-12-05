import { Plus } from "lucide-react";
import { faq } from "@/content/accueil";
import { Section } from "@/components/ui/Section";

/** Questions fréquentes : balises <details> natives (accessibles, sans JavaScript). */
export function Faq() {
  return (
    <Section id="faq" surtitre={faq.surtitre} titre={faq.titre} accent={faq.accent}>
      <div className="max-w-3xl divide-y divide-ligne border-y border-ligne">
        {faq.liste.map(({ q, r }) => (
          <details key={q} className="group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <Plus className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden />
            </summary>
            <p className="pb-5 text-encre-douce">{r}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
