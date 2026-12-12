# Samuel Puerta Patiño — Portafolio

Sitio personal construido con Next.js (App Router), TypeScript y Tailwind CSS 4.
Se despliega en Vercel.

## Contenido

Todo el contenido (proyectos, experiencia, habilidades, formación) está en
`src/lib/data.ts`. Cada afirmación sobre un proyecto debe poder comprobarse en su
repositorio: antes de agregar o cambiar un texto, revisa el código y el README
del proyecto, y distingue siempre entre experiencia laboral, proyecto aplicado,
proyecto académico y práctica personal.

Para agregar un proyecto destacado, añade un objeto a `projects`; la página
`/proyectos/<slug>` se genera sola. Los proyectos menores van en `otherProjects`.

## Estructura

```
src/
  app/
    layout.tsx            metadatos, script anti-parpadeo del tema, cabecera y pie
    page.tsx              ensambla las secciones de la portada
    proyectos/[slug]/     página de detalle de cada proyecto destacado
    globals.css           tokens de diseño (tema oscuro y claro)
    opengraph-image.tsx   imagen para compartir en redes
    sitemap.ts, robots.ts
  components/             Header, Hero, About, Experience, Projects, Skills, ...
  lib/data.ts             contenido editable
public/
  profile.jpeg
  projects/               imágenes reales de los proyectos (diagramas, capturas)
```

## Temas oscuro y claro

Los colores son variables CSS definidas en `globals.css` y activadas con
`data-theme` en `<html>`. El tema oscuro es el predeterminado, también en la
primera visita (no se consulta la preferencia del sistema operativo). La elección
manual se guarda en `localStorage` y un script en `<head>` la aplica antes del
primer pintado para evitar el parpadeo.

## Efectos visuales

Estética de terminal con vidrio translúcido: fondo animado en canvas (lluvia de
glifos tenue + red de partículas que reacciona al cursor y deja chispas), luz que
sigue al puntero, foco de luz e inclinación 3D en las tarjetas y revelado al hacer
scroll. Está implementado en `BackgroundFX.tsx` e `Interactions.tsx`; los estilos
de vidrio (`.glass`) y las animaciones están en `globals.css`. Todo respeta
`prefers-reduced-motion` y se pausa con la pestaña oculta.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

No hay suite de pruebas automatizadas; la validación se hace con `build`, `lint`
y la revisión manual descrita en el informe de la renovación.

## Despliegue

Importa el repositorio en Vercel (framework detectado: Next.js). Cada push a
`main` dispara un nuevo despliegue.
