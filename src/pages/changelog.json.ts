import type { APIRoute } from 'astro';
import { authors } from '../changelog/authors';
import { changelog, getEntries } from '../changelog/entries';

// JSON Feed 1.1: https://www.jsonfeed.org/version/1.1/
export const GET: APIRoute = async ({ site }) => {
	const url = (path: string) => new URL(path, site).href;

	const feed = {
		version: 'https://jsonfeed.org/version/1.1',
		title: `FeedSpring ${changelog.title}`,
		description: changelog.description,
		home_page_url: url('/changelog/'),
		feed_url: url('/changelog.json'),
		language: 'en',
		items: (await getEntries()).map(({ data, anchor, body }) => {
			const link = url(`/changelog/#${anchor}`);
			const author = authors[data.author];

			return {
				id: link,
				url: link,
				title: data.title,
				date_published: data.date.toISOString(),
				content_text: (body ?? '').trim(),
				...(data.image && { image: url(data.image.src) }),
				authors: [{ name: author.name, avatar: url(author.avatar.src) }],
			};
		}),
	};

	return new Response(JSON.stringify(feed, null, 2), {
		headers: { 'Content-Type': 'application/feed+json; charset=utf-8' },
	});
};
