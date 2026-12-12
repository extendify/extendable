(function () {
	'use strict';

	const header = document.querySelector('.ext-site-header');
	const part = header?.parentElement;
	if (!part?.matches('.wp-block-template-part')) {
		return;
	}
	const root = document.documentElement;
	const before = header.previousElementSibling;
	const strip = before?.matches('.wp-block-template-part') ? before : null;
	const has = (name) => header.classList.contains(`ext-site-header--${name}`);
	const autohide = ['sticky', 'autohide', 'away'].some(has)
		? has('autohide')
		: getComputedStyle(part)
				.getPropertyValue('--wp--custom--header--scroll')
				.trim() === 'hide';

	// Without style queries a relative part keeps the sticky offset.
	if (getComputedStyle(part).position !== 'sticky') {
		part.style.top = 'auto';
	}

	const measure = () => {
		root.style.setProperty('--ext-site-header-h', `${part.offsetHeight}px`);
		root.style.setProperty(
			'--ext-site-strip-h',
			`${strip?.offsetHeight ?? 0}px`
		);
	};
	new ResizeObserver(measure).observe(part);
	measure();

	let lastY = window.scrollY;
	let queued = false;
	const update = () => {
		queued = false;
		const y = window.scrollY;
		part.classList.toggle('ext-is-scrolled', y > 8);
		if (!autohide) {
			return;
		}
		const held =
			root.classList.contains('has-modal-open') ||
			part.matches(':focus-within');
		if (held || y <= part.offsetHeight) {
			part.classList.remove('ext-is-hidden');
			lastY = y;
			return;
		}
		const delta = y - lastY;
		if (Math.abs(delta) <= 4) {
			return;
		}
		part.classList.toggle('ext-is-hidden', delta > 0);
		lastY = y;
	};
	window.addEventListener(
		'scroll',
		() => {
			if (queued) {
				return;
			}
			queued = true;
			window.requestAnimationFrame(update);
		},
		{ passive: true }
	);
	part.addEventListener('focusin', () =>
		part.classList.remove('ext-is-hidden')
	);
	update();
})();
