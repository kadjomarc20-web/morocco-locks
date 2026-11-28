"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { liensMenu } from "@/content/navigation";

/** Menu du téléphone : un bouton qui déplie les liens sous la barre. */
export function MenuMobile() {
  const [ouvert, setOuvert] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOuvert((o) => !o)}
        aria-expanded={ouvert}
        aria-controls="menu-mobile"
        aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
        className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-fond-rose"
      >
        {ouvert ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>
      <ul id="menu-mobile" hidden={!ouvert} className="absolute inset-x-0 top-full border-b border-ligne bg-fond px-5 pb-4 shadow-lg">
        {liensMenu.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOuvert(false)} className="flex min-h-12 items-center border-b border-ligne text-base font-semibold last:border-0">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
