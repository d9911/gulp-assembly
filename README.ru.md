# Gulp Assembly

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![Gulp 5](https://img.shields.io/badge/Gulp-5-CF4647?logo=gulp&logoColor=white)
![Sass SCSS](https://img.shields.io/badge/Sass-SCSS-CC6699?logo=sass&logoColor=white)
![Pug templates](https://img.shields.io/badge/Pug-templates-A86454?logo=pug&logoColor=white)
[![Check](https://github.com/d9911/gulp-assembly/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/gulp-assembly/actions/workflows/check.yml)

Стартовая сборка на Gulp 5 для статических и PHP-сайтов: Pug, SCSS, webpack, WebP, SVG-спрайт, шрифты, ZIP и загрузка по FTPS.

![Скриншот демо-страницы](docs/screenshot.png)

## Возможности

- Шаблоны Pug с данными из `src/json/site.json`; в продакшене для PNG/JPEG добавляется `<picture>` с WebP.
- SCSS с картами кода в режиме разработки; autoprefixer, сортировка медиазапросов и минификация в продакшене.
- JavaScript-модули собираются webpack и транспилируются Babel.
- Оптимизация PNG/JPEG и WebP через sharp, SVG-спрайт иконок, TTF/OTF в WOFF2.
- Автообновление через BrowserSync, ZIP-архив, загрузка по FTPS, GitHub Pages.

## Быстрый старт

Нужен Node.js 22 или новее.

```bash
npm ci
npm run dev
```

Затем откройте [http://localhost:3000](http://localhost:3000).

## Команды

| Команда | Что делает |
| --- | --- |
| `npm run dev` | сборка, слежение и локальный сервер |
| `npm run build` | продакшен-сборка в `build/` |
| `npm run zip` | сборка и ZIP-архив |
| `npm run deploy` | сборка и загрузка по FTPS |
| `npm run deployG` | сборка и публикация `build/` на GitHub Pages (отправляет в ветку `gh-pages`) |
| `npm run svgSprive` | пересборка SVG-спрайта |
| `npm run grid` | генерация `src/scss/smart-grid.scss` |
| `npm run buildJSnoMinPhp` | сборка с PHP-файлами и неминифицированным `script.js` |
| `npm run check` | проверка локальных ссылок в собранном HTML |

## Makefile и очистка

`make` показывает все команды. `make clean` удаляет `node_modules`, `build/`, ZIP и сгенерированную сетку. Без `make`: `npm run clean`.

## Загрузка по FTP

Задайте переменные окружения `FTP_HOST`, `FTP_USER`, `FTP_PASSWORD`; при необходимости `FTP_DIR` и `FTP_SECURE=false` (обычный FTP). Не храните пароли в репозитории.

## Структура

```text
gulpfile.js                 сценарии задач
gulp/config/                пути и настройки
gulp/tasks/                 по файлу на задачу
src/pug/                    шаблоны
src/scss/                   стили
src/js/                     скрипты
src/json/                   данные страницы
src/img/, svgicons/, fonts/ изображения, SVG-иконки, шрифты
src/files/                  копируются без изменений
```

## Технологии

Gulp 5, Pug, Sass (SCSS), PostCSS, webpack, Babel, sharp, BrowserSync.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## Лицензия

Полный текст условий — в файле [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
