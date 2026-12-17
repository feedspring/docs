import type { APIRoute } from 'astro';
import { changelog, formatDate, getEntries } from '../changelog/entries';

export const GET: APIRoute = async () => {
  const entries = (await getEntries()).map(
    ({ data, body }) => `## ${data.title}\n\n${formatDate(data.date)}\n\n${(body ?? '').trim()}`,
  );
  const text = [`# ${changelog.title}`, changelog.description, ...entries].join('\n\n');

  return new Response(`${text}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
