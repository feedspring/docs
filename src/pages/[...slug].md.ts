import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

// Serves a Markdown version of every page at <page-url>.md
export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection('docs')).map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));

export const GET: APIRoute<{ entry: CollectionEntry<'docs'> }> = ({ props: { entry } }) => {
  const body = (entry.body ?? '')
    .replace(/^import .+ from '(?:@astrojs\/starlight|\.\.\/\.\.)\/components[^']*';\n/gm, '')
    .replace(/<TabItem label="([^"]+)">/g, '**$1**')
    .replace(/^<\/?(Tabs|TabItem|Cards)>\n/gm, '')
    .trim();
  const { title, description } = entry.data;
  const text = [`# ${title}`, description, body].filter(Boolean).join('\n\n');

  return new Response(`${text}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
