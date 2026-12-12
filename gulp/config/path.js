import { basename, resolve } from 'node:path';

const src = './src';
const out = './build';

export const path = {
	src: {
		html: `${src}/pug/*.pug`,
		scss: `${src}/scss/style.scss`,
		js: `${src}/js/app.js`,
		images: `${src}/img/**/*.{jpg,jpeg,png,gif,webp,svg}`,
		svgicons: `${src}/svgicons/*.svg`,
		fonts: `${src}/fonts/*.{ttf,otf}`,
		files: `${src}/files/**/*`,
		json: `${src}/json/**/*.json`,
		php: `${src}/php/**/*.php`,
		grid: `${src}/scss`,
	},
	build: {
		html: out,
		css: `${out}/css`,
		js: `${out}/js`,
		images: `${out}/img`,
		fonts: `${out}/fonts`,
		files: `${out}/files`,
		json: `${out}/json`,
		php: out,
	},
	watch: {
		html: `${src}/{pug,json}/**/*.{pug,json}`,
		scss: `${src}/scss/**/*.scss`,
		js: `${src}/js/**/*.js`,
		images: `${src}/img/**/*`,
		svgicons: `${src}/svgicons/*.svg`,
		fonts: `${src}/fonts/*.{ttf,otf}`,
		files: `${src}/files/**/*`,
		json: `${src}/json/**/*.json`,
		php: `${src}/php/**/*.php`,
	},
	out,
	rootFolder: basename(resolve()),
};
