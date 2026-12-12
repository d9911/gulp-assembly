# Gulp Assembly

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![Gulp 5](https://img.shields.io/badge/Gulp-5-CF4647?logo=gulp&logoColor=white)
![Sass SCSS](https://img.shields.io/badge/Sass-SCSS-CC6699?logo=sass&logoColor=white)
![Pug templates](https://img.shields.io/badge/Pug-templates-A86454?logo=pug&logoColor=white)
[![Check](https://github.com/d9911/gulp-assembly/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/gulp-assembly/actions/workflows/check.yml)

A Gulp 5 starter for static and PHP sites: Pug, SCSS, webpack, WebP, SVG sprite, fonts, ZIP and FTPS deploy.

![Screenshot of the demo page](docs/screenshot.png)

## Features

- Pug templates with data from `src/json/site.json`; `<picture>` with a WebP source for PNG/JPEG in production.
- SCSS with source maps in dev; autoprefixer, sorted media queries and minification in production.
- JavaScript modules bundled by webpack and transpiled by Babel.
- PNG/JPEG optimization and WebP via sharp, SVG icon sprite, TTF/OTF to WOFF2.
- Live reload with BrowserSync, ZIP archive, FTPS upload, GitHub Pages.

## Quick start

Requires Node.js 22 or newer.

```bash
npm ci
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | build, watch and serve |
| `npm run build` | production build into `build/` |
| `npm run zip` | build and create a ZIP |
| `npm run deploy` | build and upload over FTPS |
| `npm run deployG` | build and publish `build/` to GitHub Pages (pushes to the `gh-pages` branch) |
| `npm run svgSprive` | rebuild the SVG sprite |
| `npm run grid` | generate `src/scss/smart-grid.scss` |
| `npm run buildJSnoMinPhp` | build with PHP files and an unminified `script.js` |
| `npm run check` | check local references in the built HTML |

## Makefile and cleanup

`make` lists every command. `make clean` removes `node_modules`, `build/`, the ZIP and the generated grid. Without `make`: `npm run clean`.

## FTP deploy

Set the environment variables `FTP_HOST`, `FTP_USER`, `FTP_PASSWORD`; optionally `FTP_DIR` and `FTP_SECURE=false` (plain FTP). Do not store passwords in the repository.

## Structure

```text
gulpfile.js                 task scenarios
gulp/config/                paths and settings
gulp/tasks/                 one file per task
src/pug/                    templates
src/scss/                   styles
src/js/                     scripts
src/json/                   page data
src/img/, svgicons/, fonts/ images, SVG icons, fonts
src/files/                  copied as is
```

## Technologies

Gulp 5, Pug, Sass (SCSS), PostCSS, webpack, Babel, sharp, BrowserSync.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
