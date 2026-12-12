export function SectionHeading({
  index,
  id,
  path,
  title,
  intro,
}: {
  index: string;
  id: string;
  path: string;
  title: string;
  intro?: string;
}) {
  return (
    <div data-reveal className="mb-12 sm:mb-16">
      <p className="font-mono text-sm text-accent">
        <span className="text-subtle">{index} /</span> {path}
      </p>
      <h2
        id={id}
        className="title-xl text-gradient mt-3 text-[clamp(2.6rem,7vw,5.5rem)]"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{intro}</p>
      )}
    </div>
  );
}
