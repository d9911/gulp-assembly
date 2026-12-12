import gulp from 'gulp';
import { path } from '../config/path.js';
import { bs } from '../config/env.js';

// encoding: false keeps binary files intact (Gulp 5 decodes UTF-8 by default).
const pipe = (from, to) => () =>
	gulp.src(from, { encoding: false, allowEmpty: true }).pipe(gulp.dest(to)).pipe(bs.stream());

export const copy = pipe(path.src.files, path.build.files);
export const json = pipe(path.src.json, path.build.json);
export const php = pipe(path.src.php, path.build.php);
