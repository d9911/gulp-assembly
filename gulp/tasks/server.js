import { path } from '../config/path.js';
import { bs } from '../config/env.js';

export const server = () => {
	bs.init({
		server: { baseDir: path.build.html },
		// For PHP run a local PHP server and use instead of `server`:
		// proxy: 'localhost:8000',
		notify: false,
		port: 3000,
	});
};
