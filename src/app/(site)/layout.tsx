import { getDonneesSalon } from "@/lib/donnees";
import { ObservateurApparitions } from "@/components/motion/ObservateurApparitions";
import { EcranChargement } from "@/components/motion/EcranChargement";
import { AnnonceBanner } from "@/components/layout/AnnonceBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFlottant } from "@/components/layout/WhatsAppFlottant";

/** Coquille du site public : annonce, menu, contenu, pied de page, bouton WhatsApp. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { infos } = await getDonneesSalon();
  return (
    <>
      <EcranChargement />
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sur-accent">
        Aller au contenu
      </a>
      {infos.annonce_active && infos.annonce && <AnnonceBanner texte={infos.annonce} />}
      <Navbar />
      <main id="contenu">{children}</main>
      <Footer infos={infos} />
      <WhatsAppFlottant whatsapp={infos.whatsapp} />
      <ObservateurApparitions />
    </>
  );
}
