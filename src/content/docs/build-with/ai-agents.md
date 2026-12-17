---
title: "AI & Agents"
description: Build FeedSpring feeds with AI coding agents like Claude Code, Cursor, Codex, v0 and Lovable, using the FeedSpring skill, pre-made prompts and machine-readable docs.
head:
  - tag: title
    content: "Build Social Feeds with AI Agents & Skills | FeedSpring"
---

AI coding agents can build a FeedSpring feed for you, on almost any site. You describe the feed you want, and the agent picks the right integration method, writes the markup or query, connects your Feed ID and checks the result.

This works because FeedSpring separates data from display. There is no fixed widget for the agent to work around. It builds the feed from plain HTML attributes or a GraphQL query, using the framework and styles your site already has.

**When to use an agent**

Use an AI agent if you are:

* Working in Claude Code, Cursor, Codex, v0, Lovable, Bolt, ChatGPT, Claude or Gemini
* Building a custom layout that no pre-made component covers
* Adding a feed to a stack without a dedicated guide, such as Shopify, WordPress, Squarespace, Wix, Astro, Vue or Svelte
* Not sure which method fits your site, and want the agent to choose

If you are building visually in Webflow or Framer, a [pre-made component](https://www.feedspring.com/components) is often faster. An agent can still help you adapt one.

## How agents know about FeedSpring

Agents get their FeedSpring knowledge from three places. Each one gives them the same rules, so they don't have to guess field names or scripts.

| Source | What it gives the agent | Best for |
| --- | --- | --- |
| [The FeedSpring skill](#the-feedspring-skill) | The full integration rules, field references and tested layout templates | Agents that support Agent Skills: Claude Code, Cursor, Codex and others |
| [Pre-made prompts](#pre-made-prompts) | A ready-made brief for one layout, with a demo Feed ID | Any agent or chat assistant |
| [Machine-readable docs](#machine-readable-docs) | This documentation as plain text and Markdown | Agents that browse the web or read URLs |

### The FeedSpring skill

The [FeedSpring skill](https://github.com/feedspring/skills) is a public package of instructions that teaches an agent how to build with FeedSpring. Install it once per project:

```bash
npx skills add feedspring/skills
```

With the skill installed, the agent knows how to:

* **Choose a method.** It picks a pre-made component, [Attributes](/attributes/overview/) or the [GraphQL API](/graphql-api/overview/) based on your platform, and explains why. For example, it recommends the API when Google Reviews text needs to be indexed by search engines.
* **Ask for your Feed ID.** It asks for your own Feed ID before writing code, and checks that the ID's prefix matches the script and fields it uses.
* **Use the right fields.** It reads the field reference for each source instead of guessing, so Google Reviews text goes in `review`, not the Instagram field `caption`.
* **Start from a tested template.** It adapts a responsive layout for Instagram, Google Reviews, TikTok or Dribbble that already has the correct element types and aspect ratios.
* **Check its own work.** It runs through a checklist of the most common mistakes before it finishes.

If your agent can't run commands, point it at the skill file directly: `https://github.com/feedspring/skills/blob/main/SKILL.md`.

### Pre-made prompts

Every component in the [FeedSpring component library](https://www.feedspring.com/components) comes with a prompt you can copy or download from the component's **Prompt** tab. The prompt describes the layout, links to a live reference and includes an HTML starting point. It also includes a demo Feed ID, so the agent can build a working preview before you have your own.

The [AI agents page](https://www.feedspring.com/product/ai-agents) also has a starter prompt. It asks you a few questions first (your platform, feed source and preferred layout) and then builds the feed. You can open it directly in ChatGPT, Claude, Codex, Lovable or Gemini.

You can also write your own prompt. Start it with the skill and describe what you want:

```text
Check the FeedSpring skill (npx skills add feedspring/skills), then add an
Instagram grid with 8 posts to the homepage of my Shopify store. Match the
existing brand fonts and colours. My Feed ID is inst_YOUR_FEED_ID.
```

### Machine-readable docs

This documentation is published in formats agents can read without parsing a web page:

* **[llms.txt](https://docs.feedspring.com/llms.txt)** — an index of the documentation for language models
* **[llms-full.txt](https://docs.feedspring.com/llms-full.txt)** — the complete documentation as one text file
* **[llms-small.txt](https://docs.feedspring.com/llms-small.txt)** — a shorter version for agents with smaller context windows
* **Markdown pages** — add `.md` to any page URL, for example [/attributes/reference.md](https://docs.feedspring.com/attributes/reference.md)

The two most useful pages to give an agent are the [Attributes Reference](/attributes/reference/) and the [GraphQL Schema Reference](/graphql-api/schema-reference/). They are the complete specs.

## Build a feed with an agent

### 1. Get a Feed ID

Create a feed in the [FeedSpring dashboard](https://app.feedspring.com) and copy its Feed ID. The free plan is enough to build and publish a feed.

Feed IDs are public and safe to use in browser code, so you can paste yours straight into the prompt. No API key is needed.

### 2. Give your agent the context

Install the skill if your agent supports it:

```bash
npx skills add feedspring/skills
```

Otherwise, use a [pre-made prompt](https://www.feedspring.com/components) or include `https://docs.feedspring.com/llms.txt` in your request.

### 3. Describe the feed

Tell the agent which source you want, what you're building in and how it should look. Include your Feed ID, or let the agent use a demo ID for now.

### 4. Review and publish

Check the preview at mobile and desktop widths, then publish. If the agent used a demo Feed ID, replace it with your own first.

:::caution
Demo Feed IDs show placeholder content, not yours. The skill tells agents to label demo feeds and leave a comment where the ID should be replaced. Always check for it before you publish.
:::

## Demo Feed IDs

Agents use these live demo feeds to build a preview before you have your own Feed ID:

| Source | Demo Feed ID |
| --- | --- |
| Instagram | `inst_55ZVUQExmdej0j8vygUoP` |
| Google Reviews | `google_1nCNRAgOgIYoTG3fhUX4c` |
| TikTok | `tiktok_7ZTDgAmbdnLstuHJ2srlq` |
| Dribbble | `dribbble_3qm4sGbu4uWQI2asUboPC` |

## Which method will the agent use?

The agent chooses the same method a developer would. You can override its choice in your prompt.

| You are building in… | The agent uses |
| --- | --- |
| Framer | A pre-made Framer component, or a code component when the design needs one |
| Webflow | Attributes, often starting from a pre-made Webflow component |
| WordPress, Shopify, Squarespace, Wix, Webstudio or plain HTML | Attributes |
| React or Next.js, client-rendered | Attributes, with the script loaded on the client |
| React or Next.js, with server rendering or SEO on feed content | The GraphQL API |
| A backend, mobile app or data pipeline | The GraphQL API |

## Troubleshooting agent-built feeds

If a feed built by an agent doesn't render, check the same things you would for a hand-written one:

* The script matches the feed source, and the Feed ID prefix matches both, for example `inst_` with `instagram-attrs.js`.
* Field names come from the feed's field list. See [Instagram](/feeds/instagram/), [Google Reviews](/feeds/google-reviews/), [TikTok](/feeds/tiktok/) or [Dribbble](/feeds/dribbble/).
* With `render:dynamic`, there is exactly one post template.

See [Troubleshooting](/attributes/troubleshooting/) for the full checklist. If the agent keeps getting a detail wrong, ask it to read the skill or the [Attributes Reference](/attributes/reference/) again before it retries.

## Next steps

* [Choose your setup](/getting-started/choose-your-setup/) — how the three methods compare
* [Attributes Reference](/attributes/reference/) — every attribute and option on one page
* [GraphQL Schema Reference](/graphql-api/schema-reference/) — the full API schema
* [FeedSpring skill on GitHub](https://github.com/feedspring/skills) — the source of the skill
