# kennyigbechi.com

Source for [kennyigbechi.com](https://kennyigbechi.com): a homepage and a blog, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), deployed on Cloudflare Pages. The output is fully static.

## Commands

Requires Node 24 (see `.node-version`).

| Command           | What it does                                          |
| :---------------- | :---------------------------------------------------- |
| `npm install`     | Install dependencies                                  |
| `npm run dev`     | Dev server at `localhost:4321` (shows drafts)         |
| `npm run check`   | Type-check `.astro` and `.ts` files                   |
| `npm run build`   | Type-check, then build to `dist/`                     |
| `npm run preview` | Serve `dist/` locally                                 |

## Layout

```text
src/
  content.config.ts      blog collection schema
  content/blog/          posts (.md or .mdx); the file name is the URL slug
  assets/                images that Astro optimizes (charts, hero images)
  components/            Navigation, ThemeToggle, Comments (giscus), Chart
  components/seedkit/    hand-drawn diagrams for the SeedKit post
  layouts/               Layout (head, SEO, theme) and BlogPost
  lib/posts.ts           getPosts(), post URLs, date formatting
  lib/rough.ts           rough.js wrapper for build-time SVG diagrams
  pages/                 /, /blog/, /blog/[slug]/, /rss.xml, 404
public/
  _headers               security and cache headers for Cloudflare Pages
  social-image.png       default link preview (1200x630)
```

## Writing a post

Add `src/content/blog/<slug>.mdx`:

```yaml
---
title: 'Post title'
description: 'One or two sentences, used for search results, link previews, and RSS.'
pubDate: 2026-12-07
updatedDate: 2026-12-20   # optional; set it when you correct or revise a post
heroImage: ./hero.png     # optional, relative to the post; also used as the link preview
heroImageAlt: 'What the image shows'
tags: ['rust', 'databases']
draft: true               # optional; drafts appear in `npm run dev` only
---
```

- Put images in `src/assets/` and import them, so Astro serves resized WebP with dimensions. For charts, use `<Chart src={image} alt="..." />`, which also links to the full-size original. Write alt text that says what the image shows.
- Hand-drawn diagrams use `src/lib/rough.ts` and `RoughFigure.astro`; see `src/components/seedkit/` for examples. Give each diagram a `narrow` layout about 360 units wide so its labels stay readable on phones.
- Links between pages end with a slash (`/blog/`, `/blog/<slug>/`), matching how Cloudflare Pages serves them.

## Deployment

Cloudflare Pages builds `main` with `npm run build` and serves `dist/`. Pages serves `404.html` for unknown paths and applies `public/_headers`. If the site starts loading a new third-party script, image host, or iframe, add it to the Content-Security-Policy there.

Comments are [giscus](https://giscus.app), stored as GitHub Discussions on this repository.
