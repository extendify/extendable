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
	const nav = header.querySelector('.wp-block-navigation');
	// A look's menu-button link style keeps the menu folded at every width.
	const asksButton = () =>
		nav &&
		getComputedStyle(nav)
			.getPropertyValue('--wp--custom--nav-link--menu')
			.trim() === 'button';
	let needed;
	const widthNeeded = () => {
		const cells = [...row.children];
		const lines =
			getComputedStyle(row).flexWrap === 'wrap'
				? cells.filter(
						(cell) => getComputedStyle(cell).flexBasis === '100%'
					)
				: [];
		const shown = lines.map((cell) => cell.style.display);
		const forced = {
			width: 'max-content',
			'max-width': 'none',
			'flex-wrap': 'nowrap',
			'grid-template-columns': 'repeat(3,max-content)',
		};
		const saved = Object.keys(forced).map((name) => [
			name,
			row.style.getPropertyValue(name),
			row.style.getPropertyPriority(name),
		]);
		lines.forEach((cell) => cell.style.setProperty('display', 'none'));
		Object.entries(forced).forEach(([name, value]) =>
			row.style.setProperty(name, value)
		);
		const total = row.offsetWidth;
		const [start, middle, end] = cells.map((cell) => cell.offsetWidth);
		saved.forEach(([name, value, priority]) =>
			value
				? row.style.setProperty(name, value, priority)
				: row.style.removeProperty(name)
		);
		lines.forEach((cell, i) => {
			cell.style.display = shown[i];
		});
		// The centred grid caps its middle cell at half the row.
		return row.matches('.is-layout-grid')
			? total + Math.max(0, middle - start - end)
			: total;
	};
	// Unfolds only once the row is as wide as it needed, so the menu never flickers.
	const fit = () => {
		if (asksButton()) {
			header.classList.add('ext-site-header--folded');
			return;
		}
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
		// A late logo or a cart count changes the cells without resizing the row.
		const watcher = new ResizeObserver(refit);
		watcher.observe(row);
		[...row.children].forEach((cell) => watcher.observe(cell));
		refit();
	}

	let lastY = window.scrollY;
	let queued = false;
	const update = () => {
		queued = false;
		const y = window.scrollY;
		// The header group carries it too: a block style's css sees only its own block.
		if (y > 16) {
			part.classList.add('ext-is-scrolled');
			header.classList.add('ext-is-scrolled');
		} else if (y < 4) {
			part.classList.remove('ext-is-scrolled');
			header.classList.remove('ext-is-scrolled');
		}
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
