import gulp from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import postcss from 'gulp-postcss';
import autoprefixer from 'autoprefixer';
import sortMedia from 'postcss-sort-media-queries';
import cleanCss from 'gulp-clean-css';
import rename from 'gulp-rename';
import replace from 'gulp-replace';
import { path } from '../config/path.js';
import { bs, isBuild, isDev, onError } from '../config/env.js';

const sass = gulpSass(dartSass);

export const scss = () => {
	let stream = gulp
		.src(path.src.scss, { sourcemaps: isDev })
		.pipe(onError('SCSS'))
		.pipe(replace(/@img\//g, '../img/'))
		.pipe(sass({ style: 'expanded' }));
	if (isBuild) {
		stream = stream
			.pipe(postcss([sortMedia(), autoprefixer()]))
			.pipe(gulp.dest(path.build.css)) // readable copy
			.pipe(cleanCss());
	}
	return stream
		.pipe(rename({ suffix: '.min' }))
		.pipe(gulp.dest(path.build.css, { sourcemaps: isDev ? '.' : false }))
		.pipe(bs.stream());
};
