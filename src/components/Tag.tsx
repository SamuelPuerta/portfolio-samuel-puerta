export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}

export function ModeBadge({ mode }: { mode: "Individual" | "En equipo" }) {
  return (
    <span className="inline-block border border-accent/50 px-2 py-0.5 font-mono text-[11px] text-accent">
      {mode}
    </span>
  );
}
