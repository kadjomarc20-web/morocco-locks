import { getDonneesSalon } from "@/lib/donnees";
import { jsonLdFaq, jsonLdSalon } from "@/lib/seo";
import { faq } from "@/content/accueil";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/sections/hero/Hero";
import { Prestations } from "@/components/sections/Prestations";
import { Coiffures } from "@/components/sections/Coiffures";
import { Couleurs } from "@/components/sections/Couleurs";
import { AvantApres } from "@/components/sections/AvantApres";
import { Etapes } from "@/components/sections/Etapes";
import { Tarifs } from "@/components/sections/Tarifs";
import { BoutiqueApercu } from "@/components/sections/BoutiqueApercu";
import { Avis } from "@/components/sections/Avis";
import { Instagram } from "@/components/sections/Instagram";
import { RendezVous } from "@/components/sections/RendezVous";
import { Faq } from "@/components/sections/Faq";
import { Infos } from "@/components/sections/Infos";

// 📄 L'ACCUEIL : l'ordre des sections se change ici (une ligne = une section).
// Fonds alternés : crème / rose / espresso (le ton de chaque section est dans son composant).
export default async function Accueil() {
  const donnees = await getDonneesSalon();
  const { infos } = donnees;
  // Les coiffures « mises en avant » (admin) passent en premier, avec un badge « Coup de cœur »
  const coiffures = donnees.coiffures.filter((c) => c.visible).sort((a, b) => Number(b.mis_en_avant) - Number(a.mis_en_avant));
  const vedettes = donnees.produits.filter((p) => p.visible && p.mis_en_avant).slice(0, 4);

  return (
    <>
      <JsonLd data={jsonLdSalon(donnees)} />
      <JsonLd data={jsonLdFaq(faq.liste)} />
      <Hero />
      <Prestations />
      <Coiffures coiffures={coiffures} whatsapp={infos.whatsapp} />
      <Couleurs whatsapp={infos.whatsapp} />
      <AvantApres />
      <Etapes />
      <Tarifs coiffures={coiffures} whatsapp={infos.whatsapp} />
      <BoutiqueApercu produits={vedettes} whatsapp={infos.whatsapp} />
      <Avis />
      <Instagram url={infos.instagram_url} />
      <RendezVous coiffures={coiffures} whatsapp={infos.whatsapp} />
      <Faq />
      <Infos infos={infos} />
    </>
  );
}
