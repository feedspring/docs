import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';
import { llmsTxtOptions } from './src/llms.mjs';
import { analyticsLoader } from './src/analytics.mjs';

// [page, icon] — icons are declared in src/styles/icons.css
const page = ([slug, icon]) => ({ slug, attrs: { 'data-icon': icon ?? 'none' } });

const group = (label, directory, pages) => ({
  label,
  items: pages.map(([name, icon]) => page([`${directory}/${name}`, icon])),
});

const sidebar = [
  {
    label: 'Getting Started',
    items: [
      { label: 'Introduction', link: '/', attrs: { 'data-icon': 'hand' } },
      page(['getting-started/choose-your-setup', 'signs-post']),
      page(['getting-started/quickstart', 'book']),
    ],
  },
  group('Build with', 'build-with', [['webflow', 'webflow'], ['framer', 'framer'], ['react-nextjs', 'react'], ['ai-agents', 'sparkles']]),
  group('GraphQL API', 'graphql-api', [
    ['overview', 'code'], ['quickstart', 'bolt'], ['querying-feeds', 'magnifying-glass'], ['images', 'image'],
    ['access-and-security', 'lock'], ['errors', 'triangle-exclamation'], ['limits-and-caching', 'gauge'],
    ['schema-reference', 'sitemap'],
  ]),
  group('Attributes', 'attributes', [
    ['overview', 'html5'], ['installation', 'download'], ['fields-and-elements', 'shapes'],
    ['rendering', 'chart-simple'], ['feed-options', 'filter'], ['loading-and-events', 'spinner'],
    ['special-fields', 'star'], ['troubleshooting', 'wrench'], ['reference', 'book-bookmark'],
  ]),
  group('Feeds', 'feeds', [
    ['instagram', 'instagram'], ['google-reviews', 'google'], ['tiktok', 'tiktok'], ['dribbble', 'dribbble'],
  ]),
  group('Core Concepts', 'core-concepts', [
    ['feeds-and-syncing', 'arrows-spin'], ['posts-and-fields', 'database'], ['filtering', 'funnel'], ['plans', 'credit-card'],
  ]),
];

const site = 'https://docs.feedspring.com';

// Same share image as www.feedspring.com
const shareImage = `${site}/opengraph.jpg`;

export default defineConfig({
  site,
  integrations: [
    starlight({
      title: 'FeedSpring',
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      head: [
        // Fallback for browsers without SVG favicons
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.png', sizes: '32x32', type: 'image/png' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'script', content: analyticsLoader },
        { tag: 'meta', attrs: { property: 'og:image', content: shareImage } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'FeedSpring: social feeds for any website or app' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: shareImage } },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          content: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': `${site}/#website`,
                name: 'FeedSpring Docs',
                url: `${site}/`,
                publisher: { '@id': 'https://www.feedspring.com/#organization' },
              },
              {
                '@type': 'Organization',
                '@id': 'https://www.feedspring.com/#organization',
                name: 'FeedSpring',
                url: 'https://www.feedspring.com/',
                logo: `${site}/logo.png`,
                sameAs: ['https://x.com/feedspring_', 'https://www.linkedin.com/company/feedspring/', 'https://github.com/feedspring'],
              },
            ],
          }),
        },
      ],
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/paper-mono',
        '@fontsource-variable/host-grotesk',
        './src/styles/theme.css',
        './src/styles/icons.css',
        './src/styles/search.css',
      ],
      components: {
        Footer: './src/components/Footer.astro',
        Header: './src/components/Header.astro',
        MobileMenuFooter: './src/components/MobileMenuFooter.astro',
        PageSidebar: './src/components/PageSidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
        Sidebar: './src/components/Sidebar.astro',
        SocialIcons: './src/components/SocialIcons.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      routeMiddleware: './src/routeData.ts',
      expressiveCode: {
        themes: ['github-dark', 'github-light'],
        useStarlightUiThemeColors: true,
        styleOverrides: {
          borderRadius: '0.75rem',
          borderColor: 'var(--sl-color-hairline)',
          codeFontFamily: 'var(--sl-font-mono)',
        },
      },
      social: [
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/B7p7Qzb6Br' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/feedspring_' },
        { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/feedspring/' },
      ],
      plugins: [starlightLinksValidator(), starlightLlmsTxt(llmsTxtOptions(sidebar))],
      sidebar,
    }),
  ],
});
