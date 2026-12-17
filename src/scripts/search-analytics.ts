// Tracks what people search for. Clicks on buttons use `data-traffic-event`
// attributes instead, which the analytics script handles itself.
declare global {
	interface Window {
		webTraffic?: { track: (name: string, data?: Record<string, unknown>) => void };
	}
}

/** Strips what people may paste into the box by accident */
const clean = (query: string) =>
	query
		.trim()
		.replace(/\b(inst|google|tiktok|dribbble)_[\w-]+/gi, '[feed-id]')
		.replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[email]')
		.slice(0, 100);

const input = () => document.querySelector<HTMLInputElement>('#starlight__search input');
let timer: ReturnType<typeof setTimeout>;
let lastTracked = '';

/** Sends the current query once, after Pagefind has its results */
const trackSearch = () => {
	clearTimeout(timer);
	const query = clean(input()?.value ?? '');
	if (query.length < 3 || query === lastTracked) return;

	const message = document.querySelector('#starlight__search .pagefind-ui__message')?.textContent ?? '';
	// Pagefind says "Searching for …" until it is done
	if (/^searching/i.test(message)) {
		timer = setTimeout(trackSearch, 500);
		return;
	}
	lastTracked = query;
	window.webTraffic?.track('search', { query, results: Number(message.match(/^\d+/)?.[0] ?? 0) });
};

document.addEventListener('input', (event) => {
	if (event.target !== input()) return;
	clearTimeout(timer);
	timer = setTimeout(trackSearch, 1500);
});

document.addEventListener(
	'click',
	(event) => {
		const link = (event.target as Element).closest?.<HTMLAnchorElement>('#starlight__search .pagefind-ui__result-link');
		if (!link) return;
		trackSearch();
		window.webTraffic?.track('search-click', { query: clean(input()?.value ?? ''), page: new URL(link.href).pathname });
	},
	true,
);
