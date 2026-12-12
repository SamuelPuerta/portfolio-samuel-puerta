export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-line bg-black/10 px-2.5 py-0.5 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}

export function ModeBadge({ mode }: { mode: "Individual" | "En equipo" }) {
  return (
    <span className="inline-block rounded-full border border-accent/50 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
      {mode}
    </span>
  );
}

export function LiveBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-2/50 bg-accent-2/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-2">
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent-2" aria-hidden="true" />
      {children}
    </span>
  );
}
