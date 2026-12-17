import { getCollection } from 'astro:content';

export const changelog = {
  title: 'Changelog',
  description: 'The latest FeedSpring product updates and news.',
};

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });

/** Entries, newest first, with the anchor used on /changelog/ */
export const getEntries = async () =>
  (await getCollection('changelog'))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.data.order - b.data.order)
    .map((entry) => ({ ...entry, anchor: entry.id.replace(/^\d{4}-\d{2}-\d{2}-/, '') }));
