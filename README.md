# FeedSpring Docs

Source of [docs.feedspring.com](https://docs.feedspring.com), built with [Astro Starlight](https://starlight.astro.build).

## Development

```sh
pnpm install
pnpm dev      # local preview
pnpm build    # production build, fails on broken internal links
pnpm preview  # serve the build
```

- Pages live in `src/content/docs/`.
- The sidebar is configured in `astro.config.mjs`.
- Header tabs are in `src/navigation.ts`; `src/routeData.ts` picks the sidebar for each tab.
- Redirects are in `public/_redirects`.

## Changelog

Add a file to `src/content/changelog/` named `YYYY-MM-DD-short-title.md`:

```md
---
title: "Short title"
date: 2026-12-17
author: tom-b # see src/changelog/authors.ts
image: ../../assets/changelog/short-title.png # optional
---

What changed.
```

The changelog is also published as `/changelog/rss.xml`, `/changelog.json` (JSON Feed) and `/changelog.md`.

## Deployment

Cloudflare Pages: build command `pnpm build`, output directory `dist`.
