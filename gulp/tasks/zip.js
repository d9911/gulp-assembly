import gulp from 'gulp';
import zipPlugin from 'gulp-zip';
import { path } from '../config/path.js';

export const zip = () =>
	gulp
		.src(`${path.out}/**/*`, { encoding: false })
		.pipe(zipPlugin(`${path.rootFolder}.zip`))
		.pipe(gulp.dest('./'));
