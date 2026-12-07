# Portfolio — Diego Andrés Pizarro

Sitio personal hecho con [Astro](https://astro.build) y Tailwind CSS. Se publica en Netlify.

## Editar el contenido

Todos los textos (experiencia, proyectos, contacto, SEO) están en **`src/data/portfolio.ts`**.
Buscá `TODO` en el proyecto para ver los datos que faltan completar.

## Archivos que tenés que agregar en `public/`

| Archivo | Para qué | Tamaño recomendado |
| --- | --- | --- |
| `public/cv/CV Diego Pizarro - Full Stack Developer.pdf` | Botón "Descargar CV" (ya está; para actualizarlo, reemplazalo con el mismo nombre) | — |
| `public/og-image.png` | Imagen al compartir el link en LinkedIn/WhatsApp | 1200 × 630 px |
| `public/projects/venta-pasajes.webp` | Captura del sistema de pasajes | ~1600 px de ancho, cualquier proporción |
| `public/projects/facturas-electronicas.webp` | Captura del envío de facturas | ~1600 px de ancho, cualquier proporción |
| `public/projects/club-socios.webp` | Captura del sistema del club | ~1600 px de ancho, cualquier proporción |

Pueden ser .webp, .png o .jpg (cambiá la extensión en `src/data/portfolio.ts`). Mientras una captura no exista, se muestra un placeholder. Se detectan solas al compilar:
no hace falta tocar código. Para sistemas internos, usá datos de prueba o difuminá datos personales.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias (solo la primera vez) |
| `npm run dev` | Servidor de desarrollo en `http://localhost:4321` (se actualiza al guardar) |
| `npm run build` | Verifica errores y genera el sitio final en `dist/` |
| `npm run preview` | Sirve la carpeta `dist/` para revisarla antes de publicar |

## Deploy

Netlify usa la configuración de `netlify.toml`: ejecuta `npm run build` y publica `dist/`.
Si el sitio de Netlify está conectado al repositorio de GitHub, cada push a `master` publica una nueva versión.

La URL del sitio está en `astro.config.mjs` (`site`). Si cambiás de dominio, actualizala ahí.
