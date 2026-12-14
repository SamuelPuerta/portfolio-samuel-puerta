"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "01{}[]<>/\\;:=+*$#λ∑ƒ";

type P = { x: number; y: number; vx: number; vy: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number };

function readAccent(): [number, number, number] {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent")
    .trim();
  const m = /^#([0-9a-f]{6})$/i.exec(raw);
  if (!m) return [95, 211, 141];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Fondo animado: lluvia de glifos muy tenue + red de partículas que reacciona
 * al cursor + chispas al mover el ratón. Es decorativo (aria-hidden), se pausa
 * con la pestaña oculta y se reduce a un cuadro estático con
 * prefers-reduced-motion.
 */
export function BackgroundFX() {
  const rainRef = useRef<HTMLCanvasElement>(null);
  const netRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const rain = rainRef.current;
    const net = netRef.current;
    if (!rain || !net) return;
    const rctx = rain.getContext("2d");
    const nctx = net.getContext("2d");
    if (!rctx || !nctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let color = readAccent();
    let light = document.documentElement.getAttribute("data-theme") === "light";
    const mouse = { x: -9999, y: -9999, active: false };

    const fontSize = 15;
    let drops: { y: number; speed: number }[] = [];
    let particles: P[] = [];
    const sparks: Spark[] = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      for (const c of [rain!, net!]) {
        c.width = Math.floor(w * dpr);
        c.height = Math.floor(h * dpr);
        c.style.width = w + "px";
        c.style.height = h + "px";
      }
      rctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      nctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = w < 768;
      const step = small ? 34 : 24;
      const cols = Math.ceil(w / step);
      drops = Array.from({ length: cols }, () => ({
        y: Math.random() * -h,
        speed: 0.6 + Math.random() * 1.4,
      }));
      const count = Math.min(small ? 34 : 78, Math.floor((w * h) / 20000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
      rctx!.clearRect(0, 0, w, h);
    }

    function rgba(a: number) {
      return `rgba(${color[0]},${color[1]},${color[2]},${a})`;
    }

    let frame = 0;
    function drawRain() {
      const c = rctx!;
      // desvanece lo dibujado para dejar estela (el canvas es transparente)
      c.globalCompositeOperation = "destination-out";
      c.fillStyle = "rgba(0,0,0,0.09)";
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = "source-over";
      c.font = `${fontSize}px "JetBrains Mono Variable", monospace`;
      const step = w < 768 ? 34 : 24;
      const base = light ? 0.28 : 0.4;
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        const x = i * step;
        const near = Math.hypot(x - mouse.x, d.y - mouse.y) < 160 ? 1 : 0;
        const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        c.fillStyle = rgba(near ? Math.min(base + 0.5, 0.85) : base);
        if (frame % 2 === 0 || near) c.fillText(ch, x, d.y);
        d.y += d.speed * (near ? 2.2 : 1) * 1.4;
        if (d.y > h + 40) {
          d.y = Math.random() * -200;
          d.speed = 0.6 + Math.random() * 1.4;
        }
      }
    }

    function drawNet() {
      const c = nctx!;
      c.clearRect(0, 0, w, h);
      const lineA = light ? 0.22 : 0.2;
      const dotA = light ? 0.55 : 0.6;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 0.1) {
            const f = (130 - dist) / 130;
            p.x += (dx / dist) * f * 2.4;
            p.y += (dy / dist) * f * 2.4;
          }
        }
      }
      c.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 125) {
            c.strokeStyle = rgba(lineA * (1 - d / 125));
            c.beginPath();
            c.moveTo(a.x, a.y);
            c.lineTo(b.x, b.y);
            c.stroke();
          }
        }
        if (mouse.active) {
          const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (d < 170) {
            c.strokeStyle = rgba(0.55 * (1 - d / 170));
            c.beginPath();
            c.moveTo(a.x, a.y);
            c.lineTo(mouse.x, mouse.y);
            c.stroke();
          }
        }
        c.fillStyle = rgba(dotA);
        c.beginPath();
        c.arc(a.x, a.y, 1.5, 0, Math.PI * 2);
        c.fill();
      }
      // chispas del cursor
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.03;
        s.life -= 0.022;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        c.fillStyle = rgba(s.life * 0.9);
        c.beginPath();
        c.arc(s.x, s.y, 1 + s.life * 1.6, 0, Math.PI * 2);
        c.fill();
      }
      if (mouse.active) {
        const g = c.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 14);
        g.addColorStop(0, rgba(0.55));
        g.addColorStop(1, rgba(0));
        c.fillStyle = g;
        c.beginPath();
        c.arc(mouse.x, mouse.y, 14, 0, Math.PI * 2);
        c.fill();
      }
    }

    let raf = 0;
    let last = 0;
    function loop(t: number) {
      raf = requestAnimationFrame(loop);
      if (t - last < 28) return; // ~35 fps máx.
      last = t;
      frame++;
      drawRain();
      drawNet();
    }

    function start() {
      if (reduced || raf) return;
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    let lastSpark = 0;
    function onMove(e: PointerEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      const now = performance.now();
      if (!reduced && now - lastSpark > 24 && sparks.length < 70) {
        lastSpark = now;
        for (let k = 0; k < 2; k++) {
          sparks.push({
            x: e.clientX,
            y: e.clientY,
            vx: (Math.random() - 0.5) * 1.6,
            vy: (Math.random() - 0.7) * 1.4,
            life: 1,
          });
        }
      }
    }
    function onLeave() {
      mouse.active = false;
      mouse.x = mouse.y = -9999;
    }
    function onClick(e: PointerEvent) {
      if (reduced) return;
      for (let k = 0; k < 14; k++) {
        const a = (Math.PI * 2 * k) / 14;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * (1 + Math.random() * 1.6),
          vy: Math.sin(a) * (1 + Math.random() * 1.6),
          life: 1,
        });
      }
    }
    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }

    // Cambio de tema: relee el color de acento
    const mo = new MutationObserver(() => {
      color = readAccent();
      light = document.documentElement.getAttribute("data-theme") === "light";
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    resize();
    if (reduced) {
      // un solo cuadro estático
      drawNet();
    } else {
      start();
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onClick, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      mo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onClick);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <canvas ref={rainRef} className="absolute inset-0 opacity-90" />
      <canvas ref={netRef} className="absolute inset-0" />
    </div>
  );
}
