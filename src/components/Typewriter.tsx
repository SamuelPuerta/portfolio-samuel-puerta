"use client";

import { useEffect, useState } from "react";

/** Frases que se escriben y se borran. Sin JS (o con movimiento reducido) se ve la primera. */
export function Typewriter({ phrases }: { phrases: string[] }) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let n = phrases[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      const current = phrases[i];
      if (deleting) {
        n--;
        setText(current.slice(0, n));
        if (n <= 0) {
          deleting = false;
          i = (i + 1) % phrases.length;
          timer = setTimeout(tick, 300);
          return;
        }
        timer = setTimeout(tick, 22);
      } else {
        const next = phrases[i];
        n++;
        setText(next.slice(0, n));
        if (n >= next.length) {
          deleting = true;
          timer = setTimeout(tick, 2200);
          return;
        }
        timer = setTimeout(tick, 52);
      }
    }
    timer = setTimeout(tick, 2200);
    return () => clearTimeout(timer);
  }, [phrases]);

  return (
    <>
      <span aria-hidden="true" className="caret">
        {text}
      </span>
      <span className="sr-only">{phrases.join(", ")}</span>
    </>
  );
}
