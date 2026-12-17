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

## Analytics

Page views and events go to our own Web Traffic server (`src/analytics.mjs`), without cookies, and only from `docs.feedspring.com`.

- Buttons: add a `data-traffic-event="name"` attribute
- Search: `src/scripts/search-analytics.ts` sends the query and the number of results, with Feed IDs and emails masked

## Deployment

Releases are managed by [release-please](https://github.com/googleapis/release-please), so commits follow [Conventional Commits](https://www.conventionalcommits.org).

1. Merging into `main` opens or updates a release pull request. The site does not change yet.
2. Merging the release pull request publishes a GitHub release and deploys to Cloudflare Pages.

To redeploy `main`, run the **Release** workflow manually. Pull requests are only built, not deployed.

One-time setup:

- Cloudflare Pages project (Direct Upload): `pnpm dlx wrangler pages project create feedspring-docs --production-branch=main`
- Repository secrets: `CLOUDFLARE_API_TOKEN` (Cloudflare Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID`
- Settings → Actions → General: allow GitHub Actions to create and approve pull requests
