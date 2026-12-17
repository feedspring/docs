import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { changelog, getEntries } from '../../changelog/entries';

export const GET: APIRoute = async ({ site }) =>
  rss({
    title: `FeedSpring ${changelog.title}`,
    description: changelog.description,
    site: site!,
    trailingSlash: false,
    items: (await getEntries()).map(({ data, anchor, body }) => ({
      title: data.title,
      pubDate: data.date,
      link: `/changelog/#${anchor}`,
      description: (body ?? '').trim(),
    })),
  });
