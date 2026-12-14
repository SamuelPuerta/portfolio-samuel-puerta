import type { UiCopy } from "@/lib/i18n/types";

const tech = [
  "Java", "Spring Boot", "Kotlin", "Jetpack Compose", "Python", "FastAPI",
  "AWS Lambda", "DynamoDB", "Terraform", "Docker", "PostgreSQL", "Room",
  "Firebase", "n8n", "scikit-learn", "Solidity", "GitHub Actions", "SonarCloud",
];

export function Marquee({ ui }: { ui: UiCopy }) {
  const row = (hidden: boolean) => (
    <ul
      className="flex shrink-0 items-center gap-4 pr-4"
      aria-hidden={hidden ? "true" : undefined}
    >
      {tech.map((t) => (
        <li
          key={t}
          className="whitespace-nowrap rounded-full border border-line bg-black/10 px-4 py-1.5 font-mono text-sm text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <section
      id="cinta"
      aria-label={ui.marquee.aria}
      className="relative overflow-hidden border-y border-line/70 py-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="marquee">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
