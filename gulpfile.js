// Entry point: task scenarios. Settings live in gulp/config, tasks in gulp/tasks.
import gulp from 'gulp';
import { path } from './gulp/config/path.js';
import { copy, json, php } from './gulp/tasks/copy.js';
import { reset } from './gulp/tasks/reset.js';
import { html } from './gulp/tasks/html.js';
import { scss } from './gulp/tasks/scss.js';
import { js, jsNoMin } from './gulp/tasks/js.js';
import { images } from './gulp/tasks/images.js';
import { fonts } from './gulp/tasks/fonts.js';
import { svgSprive } from './gulp/tasks/sprite.js';
import { server } from './gulp/tasks/server.js';
import { zip } from './gulp/tasks/zip.js';
import { ftp } from './gulp/tasks/ftp.js';
import { sgrid } from './gulp/tasks/smartgrid.js';

const { series, parallel, watch } = gulp;

function watcher() {
	watch(path.watch.html, html);
	watch(path.watch.scss, scss);
	watch(path.watch.js, js);
	watch(path.watch.images, images);
	watch(path.watch.svgicons, svgSprive);
	watch(path.watch.fonts, fonts);
	watch(path.watch.files, copy);
	watch(path.watch.json, json);
	watch(path.watch.php, php);
}

const assets = parallel(copy, json, html, scss, images, svgSprive, fonts);
const main = series(reset, parallel(assets, js));

export const dev = series(main, php, parallel(watcher, server));
export const build = main;
export const deployZIP = series(main, zip);
export const deployFTP = series(main, ftp);
// PHP hosting: adds src/php and a readable (not minified) script.js
export const buildJSnoMinPhp = series(reset, parallel(assets, js, jsNoMin, php));
export { svgSprive, sgrid };
export default dev;
