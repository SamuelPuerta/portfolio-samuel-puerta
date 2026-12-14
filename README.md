# Samuel Puerta Patiño — Portafolio

Sitio personal bilingüe (español e inglés) construido con Next.js (App Router),
TypeScript y Tailwind CSS 4. Se despliega en Vercel.

## Contenido

Todo el contenido editorial (proyectos, experiencia, habilidades, formación) vive
en `src/lib/i18n/`:

```
src/lib/i18n/
  content.es.ts / content.en.ts   contenido editorial por idioma
  ui.es.ts / ui.en.ts             textos de interfaz por idioma
  types.ts                        tipos compartidos (SiteContent, UiCopy, ...)
  config.ts                       locales, rutas y utilidades de idioma
  index.ts                        getContent(locale), getUi(locale), getProject(...)
```

Los dos archivos de contenido implementan el mismo tipo `SiteContent`: si añades
un campo o un proyecto en español y olvidas la versión inglesa, **el build falla**.
Cada afirmación sobre un proyecto debe poder comprobarse en su repositorio: antes
de agregar o cambiar un texto, revisa el código y el README del proyecto, y
distingue siempre entre experiencia laboral, proyecto aplicado, proyecto académico
y práctica personal. Las dos versiones deben conservar el mismo significado y el
mismo tono; no se añaden afirmaciones en una sola de ellas.

Para agregar un proyecto destacado, añade un objeto a `projects` en
`content.es.ts` **y** en `content.en.ts`. La página `/proyectos/<slug>` y
`/en/projects/<slug>` se generan solas. Los proyectos menores van en
`otherProjects`.

## Idiomas

- Español: `/` y `/proyectos/<slug>`.
- Inglés: `/en` y `/en/projects/<slug>`.
- El botón compacto `EN`/`ES` de la cabecera cambia de idioma conservando la
  página equivalente y vuelve al inicio de ella (no arrastra anclas de sección).
  Guarda la preferencia en la cookie `locale`.
- El español es el idioma inicial. Si la cookie indica inglés, al entrar a `/` se
  redirige a `/en`; una URL explícita siempre manda.
- `src/proxy.ts` reescribe las URLs españolas a `/es/...` de forma interna y
  redirige `/es/...` a su URL limpia. No se debe enlazar nunca a `/es`.
- Cada página declara `lang`, canonical y `hreflang` (es/en). El sitemap incluye
  las dos versiones y la imagen OG se genera por idioma.

## Estructura

```
src/
  app/
    [locale]/
      layout.tsx              metadatos, script anti-parpadeo del tema, cabecera y pie
      page.tsx                ensambla las secciones de la portada
      proyectos/[slug]/       detalle de proyecto en español
      projects/[slug]/        detalle de proyecto en inglés
      opengraph-image.tsx     imagen para compartir en redes (por idioma)
    globals.css               tokens de diseño (tema oscuro y claro)
    sitemap.ts, robots.ts
  components/                 Header, LanguageToggle, Hero, ProjectDetail, ...
  lib/
    i18n/                     contenido y textos por idioma
    site.ts                   URL del sitio y enlaces personales
  proxy.ts                    rewrites de idioma y preferencia recordada
public/
  profile.jpeg
  projects/                   imágenes reales de los proyectos (diagramas, capturas)
```

## Temas oscuro y claro

Los colores son variables CSS definidas en `globals.css` y activadas con
`data-theme` en `<html>`. El tema oscuro es el predeterminado, también en la
primera visita (no se consulta la preferencia del sistema operativo). La elección
manual se guarda en `localStorage` y un script en `<head>` la aplica antes del
primer pintado para evitar el parpadeo. El idioma no afecta al tema.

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
y una revisión manual de `/`, `/en`, las ocho fichas en ambos idiomas, el cambio
de idioma y el tema.

## Despliegue

Importa el repositorio en Vercel (framework detectado: Next.js). Cada push a
`main` dispara un nuevo despliegue.
