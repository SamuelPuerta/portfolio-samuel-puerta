export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-8 text-xs text-subtle sm:flex-row sm:justify-between sm:px-8">
        <p>Medellín, Colombia</p>
        <p>© {new Date().getFullYear()} Samuel Puerta Patiño</p>
      </div>
    </footer>
  );
}
