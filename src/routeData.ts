import { defineRouteMiddleware, type StarlightRouteData } from '@astrojs/starlight/route-data';

type Entry = StarlightRouteData['sidebar'][number];
type Link = Extract<Entry, { type: 'link' }>;

const flatten = (entries: Entry[]): Link[] =>
	entries.flatMap((entry) => (entry.type === 'group' ? flatten(entry.entries) : [entry]));

// Keeps the sidebar and the previous/next links inside the current header tab
export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	const isApi = context.url.pathname.startsWith('/graphql-api');

	route.sidebar = route.sidebar.filter((entry) => (entry.label === 'GraphQL API') === isApi);

	const pages = flatten(route.sidebar);
	const index = pages.findIndex((page) => page.isCurrent);
	if (index !== -1) route.pagination = { prev: pages[index - 1], next: pages[index + 1] };
});
