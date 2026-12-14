"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { UiCopy } from "@/lib/i18n/types";

export function CopyEmail({
  email,
  labels,
}: {
  email: string;
  labels: Pick<UiCopy["contact"], "copyEmail" | "copied" | "copiedStatus">;
}) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 2200);
    } catch {
      /* sin permiso de portapapeles: el enlace mailto sigue disponible */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="glass !rounded-full inline-flex items-center gap-2 px-6 py-3.5 text-base text-fg"
    >
      {done ? (
        <Check className="h-4 w-4 text-accent" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}
      {done ? labels.copied : labels.copyEmail}
      <span className="sr-only" role="status">
        {done ? labels.copiedStatus : ""}
      </span>
    </button>
  );
}
