import { glob, mkdir, copyFile, stat } from 'node:fs/promises';
import { dirname, extname, join, relative } from 'node:path';
import sharp from 'sharp';
import { path } from '../config/path.js';
import { bs, isBuild } from '../config/env.js';

const newer = async (from, to) => {
	const target = await stat(to).catch(() => null);
	return !target || (await stat(from)).mtimeMs > target.mtimeMs;
};

// Copies originals; in build also optimizes PNG/JPEG and adds WebP versions.
export const images = async () => {
	for await (const file of glob(path.src.images)) {
		const target = join(path.build.images, relative('src/img', file));
		if (!(await newer(file, target))) continue;
		await mkdir(dirname(target), { recursive: true });
		const ext = extname(file).toLowerCase();
		if (isBuild && ['.png', '.jpg', '.jpeg'].includes(ext)) {
			const image = sharp(file);
			await (ext === '.png' ? image.clone().png({ compressionLevel: 9 }) : image.clone().jpeg({ quality: 82, mozjpeg: true })).toFile(target);
			await image.clone().webp({ quality: 82 }).toFile(target.replace(/\.\w+$/, '.webp'));
		} else {
			await copyFile(file, target);
		}
	}
	bs.reload();
};
