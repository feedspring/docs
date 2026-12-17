import { defineRouteMiddleware, type StarlightRouteData } from '@astrojs/starlight/route-data';

type Entry = StarlightRouteData['sidebar'][number];
type Link = Extract<Entry, { type: 'link' }>;

const flatten = (entries: Entry[]): Link[] =>
	entries.flatMap((entry) => (entry.type === 'group' ? flatten(entry.entries) : [entry]));

export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	const isApi = context.url.pathname.startsWith('/graphql-api');

	// Keeps the sidebar and the previous/next links inside the current header tab
	route.sidebar = route.sidebar.filter((entry) => (entry.label === 'GraphQL API') === isApi);

	const pages = flatten(route.sidebar);
	const index = pages.findIndex((page) => page.isCurrent);
	if (index !== -1) route.pagination = { prev: pages[index - 1], next: pages[index + 1] };

	// Pages with a Markdown copy only: not splash pages or the 404 page
	if (!route.entry || route.entry.data.template === 'splash' || route.id === '404') return;

	const site = context.site!;
	const url = new URL(context.url.pathname, site).href;

	// Markdown copy of the page, for AI tools (served by src/pages/[...slug].md.ts)
	route.head.push({
		tag: 'link',
		attrs: { rel: 'alternate', type: 'text/markdown', href: new URL(`/${route.id || 'index'}.md`, site).href },
	});

	// Structured data: the page as an article, with breadcrumbs back to the docs home
	const section = route.sidebar.find(
		(entry): entry is Extract<Entry, { type: 'group' }> =>
			entry.type === 'group' && entry.entries.some((link) => link.type === 'link' && link.isCurrent),
	);
	const crumbs = [{ name: 'Docs', item: site.href }];
	if (section) {
		const first = flatten(section.entries)[0];
		crumbs.push({ name: section.label, item: new URL(first.href, site).href });
	}
	if (route.id) crumbs.push({ name: route.entry.data.title, item: url });

	const graph = [
		{
			'@type': 'TechArticle',
			headline: route.entry.data.title,
			description: route.entry.data.description,
			url,
			inLanguage: 'en',
			...(route.lastUpdated && { dateModified: route.lastUpdated.toISOString() }),
			isPartOf: { '@id': `${site.href}#website` },
			publisher: { '@id': 'https://www.feedspring.com/#organization' },
		},
		...(crumbs.length > 1
			? [
					{
						'@type': 'BreadcrumbList',
						itemListElement: crumbs.map((crumb, position) => ({
							'@type': 'ListItem',
							position: position + 1,
							...crumb,
						})),
					},
				]
			: []),
	];

	route.head.push({
		tag: 'script',
		attrs: { type: 'application/ld+json' },
		content: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
	});
});
