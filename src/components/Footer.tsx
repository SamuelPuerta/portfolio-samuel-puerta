import type { UiCopy } from "@/lib/i18n/types";

export function Footer({ ui }: { ui: UiCopy }) {
  return (
    <footer className="mx-auto max-w-[1400px] px-5 pb-10 pt-6 sm:px-10">
      <div className="flex flex-col gap-2 border-t border-line pt-6 font-mono text-xs text-subtle sm:flex-row sm:justify-between">
        <p>
          <span className="text-accent">$</span> exit 0 · {ui.footer.location}
        </p>
        <p>© {new Date().getFullYear()} Samuel Puerta Patiño</p>
      </div>
    </footer>
  );
}
