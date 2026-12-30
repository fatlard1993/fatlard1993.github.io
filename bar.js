// The bar that joins the sites on this host for someone who came in by the front page. Opened any other way, a site is its
// own thing and nothing is drawn. Each site loads this from the head, before anything is drawn:
//
//	<script src="https://fatlard1993.github.io/bar.js"></script>
//
// A site is added here, once, and is on all of them.
(() => {
	const SITES = [
		{ path: 'ender-index', name: 'ender index', color: '#3fd0b8' },
		{ path: 'pandorical', name: 'Pandorical', color: '#8c5ac6' },
		{ path: 'adawable', name: 'adawable', color: '#ef6fae' },
		{ path: 'paude', name: 'paude', color: '#6cb0ee' },
		{ path: 'vanilla-bean-components', name: 'vanilla-bean-components', color: '#a3cc52', short: 'vanilla-bean' },
		{ path: 'lldtdd', name: 'lldtdd', color: '#5fc98a' },
		{ path: 'dotfiles', name: 'dotfiles', color: '#f0c674' },
		{ path: 'home-page', name: 'home-page', color: '#3475b2' },
		{ path: 'web-game-framework', name: 'web-game-framework', color: '#6b4fd8', short: 'web-game' },
		{ path: 'void-driller', name: 'void-driller', color: '#f29b1d' },
		{ path: 'land-ledger', name: 'land-ledger', color: '#6db56d' },
		{ path: 'pain-map', name: 'pain-map', color: '#b23434' },
		{ path: 'game-night', name: 'game-night', color: '#7a34b2' },
	];

	// A fork's site, or a copy run on someone's machine, isn't one of these
	const { origin } = new URL(document.currentScript.src);

	if (location.origin !== origin) return;

	const here = location.pathname.split('/')[1];

	if (!joined()) return;

	// Kept for the tab, from the front page until a site is opened from somewhere else: a search, a bookmark, its address
	function joined() {
		const from = document.referrer && new URL(document.referrer);
		const opened = performance.getEntriesByType('navigation')[0]?.type === 'navigate';

		try {
			if (!here || (from && from.origin === origin && from.pathname === '/')) sessionStorage.setItem('site-bar', 'on');
			else if (opened && (!from || from.origin !== origin)) sessionStorage.removeItem('site-bar');

			return !here || sessionStorage.getItem('site-bar') === 'on';
		} catch {
			// A browser that keeps nothing for a site
			return !here;
		}
	}

	const style = document.createElement('style');

	// Room for the bar comes out of the page's height, not on top of it: some sites fill the window and scroll within it.
	// A site's own rules for nav, a and img reach the bar, so each part starts from nothing, under an id that outranks them
	style.textContent = `
		@view-transition { navigation: auto; }

		html { box-sizing: border-box; height: 100%; padding-top: 36px !important; }
		#site-bar, #site-bar a, #site-bar img { all: unset; box-sizing: border-box; }
		#site-bar {
			view-transition-name: site-bar;
			display: flex;
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 36px;
			padding: 0 6px;
			background: #101112;
			color: #a9afb5;
			font: 13px/1 system-ui, sans-serif;
			overflow-x: auto;
			scrollbar-width: none;
		}
		#site-bar a {
			display: flex;
			position: relative;
			flex: none;
			align-items: center;
			gap: 5px;
			height: 36px;
			padding: 0 4px;
			white-space: nowrap;
			cursor: pointer;
		}
		#site-bar a:first-child { margin-right: 6px; color: #e8eaec; font-weight: 600; }
		#site-bar a:hover, #site-bar a[aria-current] { color: #fff; }
		#site-bar a:focus-visible { outline: 2px solid #fff; outline-offset: -4px; border-radius: 6px; }
		#site-bar img { width: 16px; height: 16px; }
		#site-bar i {
			view-transition-name: site-bar-here;
			position: absolute;
			right: 4px;
			bottom: 0;
			left: 4px;
			height: 2px;
		}

		::view-transition-group(site-bar) { z-index: 1; }
		::view-transition-group(site-bar-here) { z-index: 2; }

		@media (prefers-reduced-motion: reduce) {
			::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
		}
		@media print { html { padding-top: 0 !important; } #site-bar { display: none; } }
	`;
	document.head.append(style);

	const link = ({ path, name, color, short = name }) => {
		const a = document.createElement('a');

		a.href = path ? `${origin}/${path}/` : `${origin}/`;

		if (path) {
			const icon = document.createElement('img');

			icon.src = `${origin}/icons/${path}.svg`;
			icon.alt = '';
			a.append(icon);
		}

		a.append(short);

		if (path === here) {
			const mark = document.createElement('i');

			mark.style.background = color;
			a.append(mark);
			a.setAttribute('aria-current', 'true');
		}

		return a;
	};

	const bar = document.createElement('nav');

	bar.id = 'site-bar';
	bar.setAttribute('aria-label', 'Sites');
	bar.append(...[{ path: '', name: 'fatlard1993', color: '#e8eaec' }, ...SITES].map(link));

	// Beside the body rather than in it: a site drawn by a script empties the body first
	document.documentElement.append(bar);

	// On a phone the bar is wider than the screen, so the site being read is brought into view
	const current = bar.querySelector('[aria-current]');

	if (current) bar.scrollLeft = current.offsetLeft - (bar.clientWidth - current.offsetWidth) / 2;

	// A mouse's wheel only turns one way, and the bar's scrollbar is hidden
	bar.addEventListener(
		'wheel',
		event => {
			if (bar.scrollWidth <= bar.clientWidth || event.deltaX) return;

			event.preventDefault();
			bar.scrollLeft += event.deltaY;
		},
		{ passive: false },
	);

	// The next site is on its way by the time its link is pressed
	const ahead = document.createElement('script');

	ahead.type = 'speculationrules';
	ahead.textContent = JSON.stringify({
		prefetch: [{ where: { selector_matches: '#site-bar a' }, eagerness: 'moderate' }],
	});
	document.head.append(ahead);
})();
