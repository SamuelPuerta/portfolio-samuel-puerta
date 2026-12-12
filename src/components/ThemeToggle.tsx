"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  // Sincroniza con el valor que ya fijó el script inicial en <html>.
  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única del DOM al montar
    setTheme(current === "light" ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* almacenamiento no disponible: el cambio aplica solo a esta visita */
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
      title={theme === "dark" ? "Tema claro" : "Tema oscuro"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-subtle text-muted transition-all hover:rotate-12 hover:border-accent hover:text-accent"
    >
      <Sun className="icon-to-light h-4 w-4" aria-hidden="true" />
      <Moon className="icon-to-dark h-4 w-4" aria-hidden="true" />
    </button>
  );
}
