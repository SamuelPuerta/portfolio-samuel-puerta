"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { homePath, stripLocalePrefix, type Locale } from "@/lib/i18n";
import type { UiCopy } from "@/lib/i18n/types";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale, ui }: { locale: Locale; ui: UiCopy }) {
  const nav = ui.nav.items;
  const pathname = stripLocalePrefix(usePathname());
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const targets = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname, locale, nav]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isHome = pathname === homePath(locale);
  const current = isHome ? active : "proyectos";

  return (
    <header
      data-site-header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <div className="relative w-full max-w-5xl">
      <div className="glass !rounded-full">
        <div className="flex items-center justify-between gap-3 px-4 py-2 sm:px-5">
          <Link
            href={homePath(locale)}
            className="font-mono text-sm text-fg transition-colors hover:text-accent"
          >
            <span className="text-accent">samuel</span>@udea
            <span className="text-subtle">:~$</span>
          </Link>

          <nav aria-label={ui.nav.aria} className="hidden md:block">
            <ul className="flex items-center gap-1 text-sm">
              {nav.map((item) => {
                const on = current === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={`${homePath(locale)}#${item.id}`}
                      aria-current={on ? "true" : undefined}
                      className={`rounded-full px-3 py-1.5 transition-colors ${
                        on
                          ? "bg-accent/15 text-accent"
                          : "text-muted hover:bg-white/5 hover:text-fg"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle locale={locale} labels={ui.locale} />
            <ThemeToggle labels={ui.theme} />
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-subtle text-muted transition-colors hover:border-accent hover:text-accent md:hidden"
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? ui.nav.closeMenu : ui.nav.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

      </div>

      {open && (
        <nav
          id="menu-movil"
          aria-label={ui.nav.ariaMobile}
          className="glass !rounded-3xl !bg-surface/95 absolute inset-x-0 top-full mt-2 md:hidden"
        >
          <ul className="flex flex-col p-2 text-lg">
            {nav.map((item) => (
              <li key={item.id}>
                <Link
                  href={`${homePath(locale)}#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={current === item.id ? "true" : undefined}
                  className={`block rounded-2xl px-5 py-3.5 transition-colors ${
                    current === item.id
                      ? "bg-accent/15 text-accent"
                      : "text-fg hover:bg-white/5 hover:text-accent"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      </div>
    </header>
  );
}
