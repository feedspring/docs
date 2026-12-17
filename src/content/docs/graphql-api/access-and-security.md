---
title: "Access & Security"
description: How FeedSpring Feed IDs work as public keys, and how to restrict a feed to your own domains.
head:
  - tag: title
    content: "GraphQL API Access & Security | FeedSpring"
---

## No API key

A secret API key or `Authorization` header is not required. The feed is selected using its Feed ID, passed to GraphQL as `publicKey`.

:::caution
The Feed ID is public and can be used in browser code. If you configure a domain allow-list for the feed, FeedSpring also checks the request's `Origin` header.
:::

## Domain allow-list

You can restrict a feed to origins configured in the FeedSpring dashboard. When the allow-list is enabled, the request's `Origin` header must exactly match an allowed origin, including its scheme and port when applicable.

Examples of different origins:

```text
https://example.com
https://www.example.com
http://localhost:3000
```

Browsers add `Origin` automatically to cross-origin requests. A backend, build script, or command-line client must set it explicitly when accessing a restricted feed:

```bash
curl --request POST 'https://api.feedspring.com/graphql' \
  --header 'Content-Type: application/json' \
  --header 'Origin: https://example.com' \
  --data '{"query":"query Feed($publicKey: String!) { feed(publicKey: $publicKey) { __typename } }","variables":{"publicKey":"YOUR_FEED_ID"}}'
```

:::caution
An origin allow-list prevents unintended browser use, but it is not a replacement for secret authentication. Non-browser clients can set the `Origin` header themselves.
:::


## Next steps

* [Errors](/graphql-api/errors/) — including `origin_not_allowed`
* [Limits & Caching](/graphql-api/limits-and-caching/)
