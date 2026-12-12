import gulp from 'gulp';
import pug from 'gulp-pug';
import replace from 'gulp-replace';
import { readFileSync } from 'node:fs';
import { path } from '../config/path.js';
import { bs, isBuild, onError } from '../config/env.js';

// <img src="img/a.png"> -> <picture> with a WebP source (build only)
const webpPicture = (html) =>
	html.replace(
		/<img\b[^>]*?\ssrc="(img\/[^"]+)\.(?:png|jpe?g)"[^>]*>/g,
		(img, name) => `<picture><source srcset="${name}.webp" type="image/webp">${img}</picture>`,
	);

export const html = () => {
	const site = JSON.parse(readFileSync('./src/json/site.json', 'utf8'));
	const version = Date.now();
	return gulp
		.src(path.src.html)
		.pipe(onError('HTML'))
		.pipe(pug({ pretty: true, data: { site, year: new Date().getFullYear() } }))
		.pipe(replace(/@img\//g, 'img/'))
		.pipe(replace(/<img\b[\s\S]*$/, (tail) => (isBuild ? webpPicture(tail) : tail)))
		// cache busting for CSS and JS
		.pipe(replace(/\.min\.(css|js)"/g, (m) => (isBuild ? `${m.slice(0, -1)}?v=${version}"` : m)))
		.pipe(gulp.dest(path.build.html))
		.pipe(bs.stream());
};
