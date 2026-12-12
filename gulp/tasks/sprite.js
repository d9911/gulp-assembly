import gulp from 'gulp';
import svgSprite from 'gulp-svg-sprite';
import { path } from '../config/path.js';
import { bs, onError } from '../config/env.js';

// src/svgicons/*.svg -> build/img/icons/icons.svg  (use: icons.svg#name)
export const svgSprive = () =>
	gulp
		.src(path.src.svgicons)
		.pipe(onError('SVG'))
		.pipe(svgSprite({ mode: { stack: { dest: 'icons', sprite: 'icons.svg' } } }))
		.pipe(gulp.dest(path.build.images))
		.pipe(bs.stream());
