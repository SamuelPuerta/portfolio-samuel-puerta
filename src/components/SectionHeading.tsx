export function SectionHeading({
  index,
  id,
  title,
  intro,
}: {
  index: string;
  id: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-10 border-t border-line pt-6">
      <p className="font-mono text-xs text-accent">{index}</p>
      <h2
        id={id}
        className="mt-2 font-serif text-3xl tracking-tight text-fg sm:text-4xl"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          {intro}
        </p>
      )}
    </div>
  );
}
