"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { toggleLocalePath, type Locale } from "@/lib/i18n";
import type { UiCopy } from "@/lib/i18n/types";

export function LanguageToggle({
  locale,
  labels,
}: {
  locale: Locale;
  labels: UiCopy["locale"];
}) {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const target: Locale = locale === "en" ? "es" : "en";
  const label = labels.switchTo;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- conserva el ancla al cambiar de idioma
    setHash(window.location.hash);
  }, [pathname]);

  function remember() {
    document.cookie = `locale=${target}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <Link
      href={`${toggleLocalePath(pathname, target)}${hash}`}
      onClick={remember}
      aria-label={label}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-subtle font-mono text-[11px] font-semibold tracking-wide text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {target.toUpperCase()}
    </Link>
  );
}
