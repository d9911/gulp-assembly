# Gulp Assembly

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![Gulp 5](https://img.shields.io/badge/Gulp-5-CF4647?logo=gulp&logoColor=white)
![Sass SCSS](https://img.shields.io/badge/Sass-SCSS-CC6699?logo=sass&logoColor=white)
![Pug templates](https://img.shields.io/badge/Pug-templates-A86454?logo=pug&logoColor=white)
[![Check](https://github.com/d9911/gulp-assembly/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/gulp-assembly/actions/workflows/check.yml)

Plantilla de inicio con Gulp 5 para sitios estáticos y PHP: Pug, SCSS, webpack, WebP, sprite SVG, fuentes, ZIP y despliegue por FTPS.

![Captura de la página de demostración](docs/screenshot.png)

## Funciones

- Plantillas Pug con datos de `src/json/site.json`; en producción, `<picture>` con fuente WebP para PNG/JPEG.
- SCSS con source maps en desarrollo; autoprefixer, media queries ordenadas y minificación en producción.
- Módulos JavaScript empaquetados con webpack y transpilados con Babel.
- Optimización de PNG/JPEG y WebP con sharp, sprite de iconos SVG, TTF/OTF a WOFF2.
- Recarga en vivo con BrowserSync, archivo ZIP, subida por FTPS, GitHub Pages.

## Inicio rápido

Requiere Node.js 22 o posterior.

```bash
npm ci
npm run dev
```

Después abra [http://localhost:3000](http://localhost:3000).

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | compila, observa y sirve |
| `npm run build` | compilación de producción en `build/` |
| `npm run zip` | compila y crea un ZIP |
| `npm run deploy` | compila y sube por FTPS |
| `npm run deployG` | compila y publica `build/` en GitHub Pages (envía a la rama `gh-pages`) |
| `npm run svgSprive` | regenera el sprite SVG |
| `npm run grid` | genera `src/scss/smart-grid.scss` |
| `npm run buildJSnoMinPhp` | compila con archivos PHP y `script.js` sin minificar |
| `npm run check` | comprueba las referencias locales del HTML generado |

## Makefile y limpieza

`make` muestra todas las órdenes. `make clean` elimina `node_modules`, `build/`, el ZIP y la rejilla generada. Sin `make`: `npm run clean`.

## Despliegue por FTP

Defina las variables de entorno `FTP_HOST`, `FTP_USER`, `FTP_PASSWORD`; opcionalmente `FTP_DIR` y `FTP_SECURE=false` (FTP sin cifrar). No guarde contraseñas en el repositorio.

## Estructura

```text
gulpfile.js                 escenarios de tareas
gulp/config/                rutas y ajustes
gulp/tasks/                 un archivo por tarea
src/pug/                    plantillas
src/scss/                   estilos
src/js/                     scripts
src/json/                   datos de la página
src/img/, svgicons/, fonts/ imágenes, iconos SVG, fuentes
src/files/                  se copian tal cual
```

## Tecnologías

Gulp 5, Pug, Sass (SCSS), PostCSS, webpack, Babel, sharp, BrowserSync.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## Licencia

Consulte las condiciones completas en [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
