import type { InputHTMLAttributes } from "react";

export const classesChamp = "mt-1 w-full rounded-xl border border-ligne bg-fond px-3 py-2.5 text-base font-normal text-encre focus:border-accent";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; erreurs?: string[]; aide?: string };

/** Champ de formulaire admin : label, aide et erreurs renvoyées par le serveur. */
export function Champ({ label, name, erreurs, aide, ...input }: Props) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input name={name} aria-invalid={Boolean(erreurs?.length)} className={classesChamp} {...input} />
      {aide && <span className="mt-1 block text-xs font-normal text-encre-douce">{aide}</span>}
      {erreurs?.map((e) => <span key={e} className="mt-1 block text-sm font-normal text-red-700 dark:text-red-300">{e}</span>)}
    </label>
  );
}

export function CaseACocher({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-5 accent-[var(--accent)]" />
      {label}
    </label>
  );
}

export function Message({ ok, children }: { ok?: boolean; children: React.ReactNode }) {
  return (
    <p role={ok ? "status" : "alert"} className={`rounded-xl p-3 text-sm ${ok ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200" : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200"}`}>
      {children}
    </p>
  );
}
