import { glob, mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';
import { Font, woff2 } from 'fonteditor-core';
import { path } from '../config/path.js';

const weights = { thin: 100, extralight: 200, light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, heavy: 800, black: 900 };

// src/fonts/Name-Bold.ttf -> build/fonts/*.woff2 + build/css/fonts.css
export const fonts = async () => {
	const faces = [];
	for await (const file of glob(path.src.fonts)) {
		await woff2.init();
		const type = extname(file).slice(1).toLowerCase();
		const name = basename(file, extname(file));
		const [family, weight = 'regular'] = name.split('-');
		const data = Font.create(await readFile(file), { type }).write({ type: 'woff2' });
		await mkdir(path.build.fonts, { recursive: true });
		await writeFile(`${path.build.fonts}/${name}.woff2`, data);
		faces.push(`@font-face {\n\tfont-family: "${family}";\n\tfont-weight: ${weights[weight.toLowerCase()] ?? 400};\n\tfont-display: swap;\n\tsrc: url("../fonts/${name}.woff2") format("woff2");\n}\n`);
	}
	await mkdir(path.build.css, { recursive: true });
	await writeFile(`${path.build.css}/fonts.css`, faces.sort().join('\n'));
};
