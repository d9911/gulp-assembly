//основной модуль
import gulp from "gulp";
//импорт путей
import {path} from "./gulp/config/path.js";
import { plugins } from "./gulp/config/plugins.js";
//передаём значения в глобальную переменную , чтобы было доступно везде 
global.app ={
	isBuild: process.argv.includes('--build'),
	isDev: !process.argv.includes('--build'),
	path: path,
	gulp: gulp,
  plugins: plugins
}

// Импорт задач
import { copy } from "./gulp/tasks/copy.js";
import { reset } from "./gulp/tasks/reset.js";
import { html } from "./gulp/tasks/html.js";
import { server } from "./gulp/tasks/server.js";
import { scss } from "./gulp/tasks/scss.js";
import { js } from "./gulp/tasks/js.js";
import { images } from "./gulp/tasks/images.js";
import { otfToTtf, ttfToWoff, fontsStyle } from "./gulp/tasks/fonts.js";
import { svgSprive } from "./gulp/tasks/svgSprive.js";
import { zip } from "./gulp/tasks/zip.js";
import { ftp } from "./gulp/tasks/ftp.js";
import { json } from "./gulp/tasks/json.js";
// с сборки для php @#?!PHP
import {jsMin,jsNoMin} from "./gulp/tasks/jsNoMin.js";
import {php} from "./gulp/tasks/php.js";
// если нужен раскоментировать 39 строку и закоментировать 38
import {phpmailer} from "./gulp/tasks/php-mailer.js";
import { sgrid} from "./gulp/tasks/smartgrid.js";

 function watcher() {
  // gulp.series(html, ftp) - for each case to automatically load changes
  gulp.watch(path.watch.files, copy);
  gulp.watch(path.watch.html, html);//gulp.series(html,ftp) // чтобы заливать сразу на сервер
  gulp.watch(path.watch.scss, scss);
  gulp.watch(path.watch.js, js);
  gulp.watch(path.watch.images, images);
  gulp.watch(path.watch.json, json);
}

export { svgSprive }// doesnt execute every time, 'cause icons prepared once, executes manually

// Последовательная обработака шрифтов
const fonts = gulp.series(otfToTtf, ttfToWoff, fontsStyle);

// Основные задачи
const mainTasks = gulp.series(fonts, gulp.parallel(copy, html, scss, js, json, images, svgSprive));
const mainTasksPhp = gulp.series(fonts, gulp.parallel(copy, html, php, scss, jsMin, images, phpmailer));///@#?!PHP

// Построение сценариев выполнения задач
// building task execution scripts
const dev = gulp.series(reset, mainTasks, gulp.parallel (watcher, server));
const build = gulp.series(reset, mainTasks);
const deployZIP = gulp.series(reset, mainTasks, zip);
const deployFTP = gulp.series(reset, mainTasks, ftp);

//@#?!PHP
const buildJSnoMinPhp = gulp.series(reset, mainTasksPhp, jsNoMin);

// Экспорт сценариев
// scripts export
export { dev };
export { build };
export { deployZIP };
export { deployFTP };

export { buildJSnoMinPhp };
export {sgrid};

// Выполнение сценария по умолчанию
// default script execution
gulp.task('default', dev);

