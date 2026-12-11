import { Button } from "@/components/ui/Button";

export default function PageIntrouvable() {
  return (
    <main className="motif-tresse grid min-h-dvh place-items-center bg-fond-rose px-5 text-center">
      <div>
        <p className="font-titre text-[8rem] leading-none italic text-accent">404</p>
        <h1 className="mt-2 font-titre text-3xl">Cette page s&apos;est détressée</h1>
        <p className="mt-2 text-encre-douce">Elle n&apos;existe pas ou a été déplacée.</p>
        <Button href="/" taille="lg" className="mt-8">Retour à l&apos;accueil</Button>
      </div>
    </main>
  );
}
