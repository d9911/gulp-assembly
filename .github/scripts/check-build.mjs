// Checks that every local file referenced by the built HTML exists.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'build';
const errors = [];
const pages = readdirSync(root).filter((f) => f.endsWith('.html'));
if (!pages.length) errors.push('no HTML pages in build/');

for (const page of pages) {
	const html = readFileSync(join(root, page), 'utf8');
	for (const [, raw] of html.matchAll(/\s(?:src|srcset|href)="([^"]+)"/g)) {
		if (/^([a-z][a-z0-9+.-]*:|\/\/|#|\.\/$)/i.test(raw)) continue;
		if (!existsSync(join(root, raw.split(/[?#]/)[0]))) errors.push(`${page}: missing "${raw}"`);
	}
}

if (errors.length) {
	console.error(errors.join('\n'));
	process.exit(1);
}
console.log(`OK: ${pages.length} page(s), all local references exist`);
