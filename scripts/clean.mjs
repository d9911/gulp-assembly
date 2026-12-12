// Removes what installing and building created; sources stay.
import { rmSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const zip = `${basename(fileURLToPath(root))}.zip`; // made by `npm run zip`
const targets = ['node_modules', 'build', zip, 'src/scss/smart-grid.scss'];

for (const target of targets) {
	rmSync(new URL(target, root), { recursive: true, force: true });
	console.log(`removed ${target}`);
}
