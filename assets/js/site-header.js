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
	const autohide = has('autohide');

	const measure = () => {
		root.style.setProperty('--ext-site-header-h', `${part.offsetHeight}px`);
		root.style.setProperty(
			'--ext-site-strip-h',
			`${strip?.offsetHeight ?? 0}px`
		);
	};
	new ResizeObserver(measure).observe(part);
	measure();

	const row = header.querySelector('.ext-site-header__row');
	const narrow = window.matchMedia('(max-width: 1023px)');
	let needed;
	const widthNeeded = () => {
		const cells = [...row.children];
		const lines =
			getComputedStyle(row).flexWrap === 'wrap'
				? cells.filter(
						(cell) => getComputedStyle(cell).flexBasis === '100%'
					)
				: [];
		const saved = row.style.cssText;
		lines.forEach((cell) => cell.style.setProperty('display', 'none'));
		row.style.cssText +=
			';width:max-content;max-width:none;flex-wrap:nowrap;grid-template-columns:repeat(3,max-content)';
		const total = row.offsetWidth;
		const [start, middle, end] = cells.map((cell) => cell.offsetWidth);
		row.style.cssText = saved;
		lines.forEach((cell) => cell.style.removeProperty('display'));
		// The centred grid caps its middle cell at half the row.
		return row.matches('.is-layout-grid')
			? total + Math.max(0, middle - start - end)
			: total;
	};
	// Unfolds only once the row is as wide as it needed, so the menu never flickers.
	const fit = () => {
		const folded = header.classList.contains('ext-site-header--folded');
		if (narrow.matches) {
			needed = undefined;
			if (folded) {
				header.classList.remove('ext-site-header--folded');
			}
			return;
		}
		const width = row.offsetWidth;
		if (needed !== undefined && folded === width < needed) {
			return;
		}
		if (folded) {
			header.classList.remove('ext-site-header--folded');
		}
		needed = widthNeeded();
		header.classList.toggle('ext-site-header--folded', width < needed);
	};
	const refit = () => {
		needed = undefined;
		fit();
	};
	if (row) {
		window.addEventListener('resize', fit);
		document.fonts?.ready.then(refit);
		refit();
	}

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
