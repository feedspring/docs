---
title: "Posts & Fields"
description: How FeedSpring structures feed data into posts and fields, and why that structure is the same across every delivery method.
head:
  - tag: title
    content: "Posts, Profiles & Fields Explained | FeedSpring"
---

Every FeedSpring feed is made up of posts and fields.

Understanding this structure is the key to building layouts with FeedSpring.

## What is a post?

A post is a single item inside a feed.

Depending on the source, this could be:

* An Instagram post
* A Google review
* A TikTok video
* A Dribbble shot

Each feed contains multiple posts.

## What is a field?

A field is a piece of data inside a post.

For example:

* An image
* A caption or description
* A link
* A timestamp
* A rating

Fields are what you use to display content.

## Example

Here is a simplified example of a post:

```json
{
  "img": "image-url.jpg",
  "caption": "New product launch",
  "link": "https://...",
  "timestamp": "2026-01-01T12:00:00Z"
}
```

Each key is a field.

## Fields are different for each feed

Each platform provides different data.

### Instagram (Preview)

:::note
Just a preview, view all attributes on the [Instagram](/feeds/instagram/) feeds page
:::

* `img`
* `caption`
* `like-count`
* `comment-count`

### Google Reviews (Preview)

:::note
Just a preview, view all attributes on the [Google Review](/feeds/google-reviews/) feeds page
:::

* `review`
* `rating`
* `name`
* `avatar`

### TikTok (Preview)

:::note
Just a preview, view all attributes on the [TikTok](/feeds/tiktok/) feeds page
:::

* `img`
* `description`
* `view-count`
* `like-count`

### Dribbble (Preview)

:::note
Just a preview, view all attributes on the [Dribbble](/feeds/dribbble/) feeds page
:::

* `img`
* `title`
* `link`
* `timestamp`

👉 See each feed pages for the full list of fields.

## Profile fields vs post fields

Feeds also include profile-level data.

### Profile fields

These describe the account or source:

* Name
* Avatar
* Bio
* Follower count

### Post fields

These describe individual items:

* Image or media
* Text content
* Timestamp
* Engagement data

Both can be used when building layouts.

## How fields are used

Every delivery method works with the same fields. Only the way you refer to them changes. For example, an Instagram post's image:

| Method | How you use it |
| --- | --- |
| [Attributes](/attributes/overview/) | `<img feed-field="img">` |
| [GraphQL API](/graphql-api/overview/) | `posts { nodes { image { url } } }` |
| [Framer components](/build-with/framer/) | Shown automatically, styled through property controls |

Each feed page lists every field with both its attribute name and its GraphQL field.

## Why this matters

Once you understand posts and fields:

* You can build any layout
* You can switch between delivery methods
* You can combine feeds across platforms

This is the core of how FeedSpring works.

## Summary

* A feed contains posts
* Each post contains fields
* Fields are the data you display
* Fields vary by platform
* The structure is always the same
