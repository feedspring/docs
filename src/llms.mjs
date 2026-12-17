// Options for starlight-llms-txt. The page index in llms.txt is built from the sidebar,
// so new pages appear there automatically.
import { existsSync, readFileSync } from 'node:fs';

const site = 'https://docs.feedspring.com';

/** Reads `title` and `description` from a page's frontmatter */
const frontmatter = (slug) => {
  const file = ['md', 'mdx']
    .map((ext) => new URL(`./content/docs/${slug}.${ext}`, import.meta.url))
    .find((url) => existsSync(url));
  const head = readFileSync(file, 'utf8').split('\n---')[0];
  const field = (name) => head.match(new RegExp(`^${name}: "?(.*?)"?$`, 'm'))?.[1];
  return { title: field('title'), description: field('description') };
};

const pageIndex = (sidebar) =>
  sidebar
    .map((group) => {
      const links = group.items
        .filter((item) => item.slug)
        .map(({ slug }) => {
          const { title, description } = frontmatter(slug);
          return `- [${title}](${site}/${slug}.md): ${description}`;
        });
      return links.length ? `### ${group.label}\n\n${links.join('\n')}` : '';
    })
    .filter(Boolean)
    .join('\n\n');

export const llmsTxtOptions = (sidebar) => ({
  projectName: 'FeedSpring',
  description:
    'FeedSpring is a social feed platform for adding live Instagram, Google Reviews, TikTok and Dribbble feeds to any website or app. It separates data from display: FeedSpring fetches, stores and refreshes the content, and you design the layout.',
  details: `Key facts:

- Supported sources: Instagram, Google Reviews, TikTok and Dribbble. No other platforms are supported.
- Three delivery methods use the same feed data: pre-made components (Framer, Webflow), HTML attributes (any site, one script tag) and a GraphQL API (\`https://api.feedspring.com/graphql\`).
- Every feed has a public Feed ID, safe to use in browser code. No API key is needed. The prefix names the source: \`inst_\`, \`google_\`, \`tiktok_\`, \`dribbble_\`. The Feed ID, the script and the field names must all match the same source.
- Field names differ per source. Check the feed's page before writing markup; guessed field names render nothing.
- AI coding agents can install the FeedSpring skill with \`npx skills add feedspring/skills\` (https://github.com/feedspring/skills).
- Every page is also available as Markdown: add \`.md\` to its URL.

## Pages

${pageIndex(sidebar)}`,
  customSets: [
    {
      label: 'Attributes',
      paths: ['attributes/**', 'feeds/**', 'build-with/webflow'],
      description: 'building feeds into HTML with the feedspring and feed-field attributes, with the fields for every source',
    },
    {
      label: 'GraphQL API',
      paths: ['graphql-api/**', 'feeds/**', 'build-with/react-nextjs'],
      description: 'fetching feed data with the GraphQL API, with the queries and fields for every source',
    },
  ],
  promote: ['index', 'getting-started/**', 'attributes/reference', 'graphql-api/schema-reference'],
  optionalLinks: [
    { label: 'FeedSpring skill', url: 'https://github.com/feedspring/skills', description: 'instructions and templates for AI coding agents' },
    { label: 'Components', url: 'https://www.feedspring.com/components', description: 'pre-made layouts, each with a prompt for AI agents' },
    { label: 'Pricing', url: 'https://www.feedspring.com/pricing' },
    { label: 'Changelog', url: `${site}/changelog.md`, description: 'product updates' },
    { label: 'Dashboard', url: 'https://app.feedspring.com', description: 'create feeds and find Feed IDs' },
  ],
});
