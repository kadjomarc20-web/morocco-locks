import Image from "next/image";
import Link from "next/link";

type Props = {
  nom: string;
  detail: string;
  image: string | null;
  visible: boolean;
  enAvant?: boolean;
  lienModifier: string;
  /** Action serveur qui inverse « visible » (déjà liée à l'élément) */
  basculer: () => Promise<void>;
};

/** Une ligne de liste admin : vignette, nom, prix, bouton Visible/Masqué, lien Modifier. */
export function LigneAdmin({ nom, detail, image, visible, enAvant, lienModifier, basculer }: Props) {
  return (
    <li className="flex items-center gap-3 py-3">
      <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-fond-rose">
        {image && <Image src={image} alt="" fill sizes="48px" className="object-cover" />}
      </div>
      <div className={`min-w-0 flex-1 ${visible ? "" : "opacity-50"}`}>
        <p className="truncate font-semibold">{nom}{enAvant && <span className="ml-2 text-xs text-accent">★ en avant</span>}</p>
        <p className="text-sm text-encre-douce">{detail}</p>
      </div>
      <form action={basculer}>
        <button type="submit" className={`min-h-11 cursor-pointer rounded-full px-3 text-xs font-bold ${visible ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200" : "bg-fond-rose text-encre-douce"}`}>
          {visible ? "Visible" : "Masqué"}
        </button>
      </form>
      <Link href={lienModifier} className="inline-flex min-h-11 items-center rounded-full border border-ligne px-3 text-xs font-bold hover:border-accent hover:text-accent">Modifier</Link>
    </li>
  );
}
