"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

/*
 * Se ejecuta antes del primer pintado: usa el tema guardado y, si no hay,
 * el oscuro (sin mirar la preferencia del sistema operativo).
 */
const themeScript = `(function(){var t="dark";try{var s=localStorage.getItem("theme");if(s==="light"||s==="dark")t=s}catch(e){}document.documentElement.setAttribute("data-theme",t);document.documentElement.classList.add("js")})();`;

/*
 * useServerInsertedHTML inyecta el script solo en el HTML del servidor (justo
 * antes de </head>). Así no forma parte del árbol que React vuelve a renderizar
 * al navegar, que es lo que provoca el aviso "Encountered a script tag...".
 * Next vuelca el HTML insertado en varios puntos del documento, por eso el ref
 * garantiza que el script se emita una única vez.
 */
export function ThemeScript() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
  });

  return null;
}
