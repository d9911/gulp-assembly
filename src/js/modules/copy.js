export function initCopy() {
	document.querySelectorAll('[data-copy]').forEach((button) => {
		button.addEventListener('click', async () => {
			await navigator.clipboard.writeText(document.querySelector(button.dataset.copy).textContent);
			button.textContent = 'Copied';
			setTimeout(() => (button.textContent = 'Copy'), 1500);
		});
	});
}
