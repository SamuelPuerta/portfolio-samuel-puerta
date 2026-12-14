import { Camera, GitBranch, Link2, Mail } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { CopyEmail } from "./CopyEmail";
import type { UiCopy } from "@/lib/i18n/types";
import { links } from "@/lib/site";

const items = [
  { href: links.linkedin, label: "LinkedIn", value: "samuelpuerta-softwaredev", Icon: Link2 },
  { href: links.github, label: "GitHub", value: "SamuelPuerta", Icon: GitBranch },
  { href: links.instagram, label: "Instagram", value: "samuel.puerta", Icon: Camera },
];

export function Contact({ ui }: { ui: UiCopy }) {
  const { contact } = ui;

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="mx-auto max-w-[1400px] px-5 pb-28 pt-24 sm:px-10"
    >
      <SectionHeading
        index="06"
        id="contacto-titulo"
        path={contact.path}
        title={contact.title}
        intro={contact.intro}
      />
      <div data-reveal className="glass p-8 sm:p-12">
        <p className="font-mono text-sm text-subtle">
          <span className="text-accent">$</span> {contact.terminal}
        </p>
        <a
          href={`mailto:${links.email}`}
          className="title-xl mt-4 text-accent block break-all text-[clamp(1.6rem,4.6vw,4rem)] underline-offset-8 hover:underline"
        >
          {links.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${links.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-accent-fg shadow-[0_0_40px_-10px_var(--accent)] transition-transform hover:-translate-y-0.5"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {contact.writeMe}
          </a>
          <CopyEmail email={links.email} labels={contact} />
          {items.map(({ href, label, value, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="glass !rounded-full inline-flex items-center gap-2 px-6 py-3.5 text-base text-fg"
            >
              <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
              <span className="font-mono text-sm text-subtle">{label}</span>
              {value}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
