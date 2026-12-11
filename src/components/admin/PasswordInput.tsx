"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { classesChamp } from "./Champ";

// Champ mot de passe avec un œil pour afficher / masquer (repris de Zenab Glass)
export function PasswordInput(props: Omit<React.ComponentPropsWithoutRef<"input">, "type" | "className">) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input {...props} type={visible ? "text" : "password"} autoCapitalize="none" autoCorrect="off" spellCheck={false} className={`${classesChamp} pr-12`} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
        aria-pressed={visible}
        className="absolute inset-y-0 right-0 mt-1 grid w-12 cursor-pointer place-items-center text-encre-douce hover:text-accent"
      >
        {visible ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}
      </button>
    </div>
  );
}
