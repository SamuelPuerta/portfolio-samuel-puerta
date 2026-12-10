import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/#experiencia", label: "Experiencia" },
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#habilidades", label: "Habilidades" },
  { href: "/#contacto", label: "Contacto" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link
          href="/"
          className="font-mono text-sm text-fg transition-colors hover:text-accent"
        >
          samuel<span className="text-accent">.</span>puerta
        </Link>
        <div className="flex items-center gap-4">
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm text-muted">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
      <nav
        aria-label="Principal (móvil)"
        className="border-t border-line md:hidden"
      >
        <ul className="flex gap-5 overflow-x-auto px-5 py-2 text-sm text-muted [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {nav.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link href={item.href} className="hover:text-accent">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
