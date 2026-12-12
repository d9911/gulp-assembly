const KEY = 'theme';

const read = () => {
	try {
		return localStorage.getItem(KEY);
	} catch {
		return null;
	}
};

export function initTheme() {
	const root = document.documentElement;
	root.dataset.theme = read() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
	document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
		root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
		try {
			localStorage.setItem(KEY, root.dataset.theme);
		} catch {
			// storage is unavailable: the choice lasts until reload
		}
	});
}
