import plumber from 'gulp-plumber';
import notify from 'gulp-notify';
import { PassThrough } from 'node:stream';
import browserSync from 'browser-sync';

export const isBuild = process.argv.includes('--build');
export const isDev = !isBuild;
export const bs = browserSync.create();

// In dev an error is reported and watching goes on; in build it must fail the run (CI).
export const onError = (title) =>
	isDev
		? plumber({ errorHandler: notify.onError({ title, message: '<%= error.message %>' }) })
		: new PassThrough({ objectMode: true });
