/** Header tabs. Each documentation tab shows its own sidebar, see src/routeData.ts */
export const getTabs = (pathname: string) => {
	const current = pathname.startsWith('/changelog')
		? 'changelog'
		: pathname.startsWith('/graphql-api')
			? 'api'
			: 'docs';

	return [
		{ id: 'docs', label: 'Documentation', href: '/' },
		{ id: 'api', label: 'GraphQL API', href: '/graphql-api/overview/' },
		{ id: 'changelog', label: 'Changelog', href: '/changelog/' },
	].map((tab) => ({ ...tab, isCurrent: tab.id === current }));
};

export const links = {
	website: 'https://www.feedspring.com',
	dashboard: 'https://app.feedspring.com',
};
