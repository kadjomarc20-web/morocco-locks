import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { lienWhatsApp, messageBonjour } from "@/lib/whatsapp";

/** Bouton WhatsApp toujours visible en bas à droite (repris de Zenab Glass). */
export function WhatsAppFlottant({ whatsapp }: { whatsapp: string }) {
  return (
    <aside aria-label="Contact rapide">
    <a
      href={lienWhatsApp(whatsapp, messageBonjour)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire au salon sur WhatsApp"
      className="ombre-douce fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-[#1f8f4e] text-white transition-transform duration-200 hover:scale-105 md:right-6 md:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
    </aside>
  );
}
