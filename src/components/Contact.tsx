import { GitBranch, Link2, Mail } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { links } from "@/lib/data";

const items = [
  {
    href: `mailto:${links.email}`,
    label: "Correo",
    value: links.email,
    Icon: Mail,
    external: false,
  },
  {
    href: links.linkedin,
    label: "LinkedIn",
    value: "samuelpuerta-softwaredev",
    Icon: Link2,
    external: true,
  },
  {
    href: links.github,
    label: "GitHub",
    value: "SamuelPuerta",
    Icon: GitBranch,
    external: true,
  },
];

export function Contact() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8"
    >
      <SectionHeading
        index="06"
        id="contacto-titulo"
        title="Contacto"
        intro="Si quieres conversar sobre un proyecto, una colaboración o algo de lo que ves aquí, escríbeme. El correo es el canal más directo."
      />
      <ul className="grid gap-4 sm:grid-cols-3">
        {items.map(({ href, label, value, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="group flex h-full flex-col gap-2 border border-line bg-surface p-5 transition-colors hover:border-accent"
            >
              <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
              <span className="font-mono text-xs text-subtle">{label}</span>
              <span className="break-all text-fg transition-colors group-hover:text-accent">
                {value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
