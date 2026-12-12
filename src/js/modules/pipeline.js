// Visual walk through the build: an illustration, it does not run Gulp
export function initPipeline() {
	const root = document.querySelector('[data-pipeline]');
	if (!root) return;
	const rows = [...root.querySelectorAll('.pipe__row')];
	const button = root.querySelector('[data-run]');
	const status = root.querySelector('[data-status]');

	button.addEventListener('click', () => {
		button.disabled = true;
		rows.forEach((row) => row.classList.remove('is-done'));
		status.textContent = 'Building…';
		rows.forEach((row, i) => {
			setTimeout(() => {
				row.classList.add('is-done');
				if (i === rows.length - 1) {
					status.textContent = 'Done. The site is in build/.';
					button.disabled = false;
					button.textContent = 'Run again';
				}
			}, 220 * (i + 1));
		});
	});
}
