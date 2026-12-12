"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Comportamientos globales sin render: luz que sigue al cursor, foco de luz
 * dentro de las tarjetas de vidrio, inclinación 3D, revelado al hacer scroll
 * y barra de progreso. Todo se desactiva con prefers-reduced-motion cuando
 * corresponde.
 */
export function Interactions() {
  const pathname = usePathname();

  // Progreso de scroll y luz del cursor (una sola vez)
  useEffect(() => {
    const root = document.documentElement;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let raf = 0;
    let px = 0;
    let py = 0;
    let target: EventTarget | null = null;

    function onMove(e: PointerEvent) {
      px = e.clientX;
      py = e.clientY;
      target = e.target;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        root.style.setProperty("--mx", px + "px");
        root.style.setProperty("--my", py + "px");
        const card = (target as Element | null)?.closest?.(".glass") as HTMLElement | null;
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--x", px - r.left + "px");
          card.style.setProperty("--y", py - r.top + "px");
        }
      });
    }
    function onScroll() {
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--sp", String(max > 0 ? Math.min(window.scrollY / max, 1) : 0));
    }
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Revelado e inclinación: se vuelve a escanear en cada navegación
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)"));
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      items.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    if (fine && !reduced) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const max = 5;
        function move(e: PointerEvent) {
          const r = el.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(1100px) rotateX(${(-ny * max).toFixed(2)}deg) rotateY(${(nx * max).toFixed(2)}deg) translateY(-3px)`;
        }
        function leave() {
          el.style.transform = "";
        }
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }
    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
