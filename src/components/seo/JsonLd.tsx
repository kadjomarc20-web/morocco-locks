import { serialiserJsonLd } from "@/lib/seo";

/** Données structurées pour Google (balise non exécutée : la CSP ne la bloque pas). */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialiserJsonLd(data) }} />;
}
