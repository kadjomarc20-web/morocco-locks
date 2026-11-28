import { liensMenu } from "@/content/navigation";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { MenuMobile } from "./MenuMobile";
import { PerleTheme } from "./PerleTheme";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-ligne/70 bg-fond/85 backdrop-blur-md">
      <nav aria-label="Navigation principale" className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Logo />
        <ul className="hidden items-center gap-1 text-sm font-semibold md:flex">
          {liensMenu.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-flex min-h-11 items-center rounded-full px-3 transition-colors hover:text-accent">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex h-full items-center gap-1 sm:gap-2">
          <PerleTheme />
          {/* Sur téléphone, le rendez-vous est dans le hero et dans le menu */}
          <span className="hidden sm:block"><Button href="#rendez-vous" className="px-4 whitespace-nowrap">Rendez-vous</Button></span>
          <MenuMobile />
        </div>
      </nav>
    </header>
  );
}
