# Robin Dhiman — Portfolio

Personal portfolio + blog for Robin Dhiman (senior web engineer, e-commerce focus).

> **Personal repo.** Code is public for reference. This repository does not accept external contributions — Issues, Discussions, and Wiki are disabled, and Pull Requests will be closed without review (typo-fix exceptions occasionally welcome).

**Stack:** Next.js 16 · TypeScript · Tailwind CSS v4 · MDX · Shiki · next-themes

**Design:** an underwater world in folded paper. Scrolling is a dive, from the sky through the water to the dark sea floor. A photo folds into a paper robin wearing a snorkel mask, every article is a fish you can catch, and dark mode is a night dive. The scenes are drawn in SVG and animated in the browser, with light and dark themes, touch versions of the interactions, and still versions for reduced motion.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Writing a blog post

1. Create a new file at `content/blog/your-post-slug.mdx`
2. Add frontmatter:

```mdx
---
title: "Your post title"
description: "Short summary for SEO and the blog index."
date: "2026-04-19"
readTime: "6 min"
tags: ["Magento 2", "PHP"]
---

Your markdown here. Code fences with language get full syntax highlighting via Shiki at build time.
```

3. Save. The post appears on `/blog` automatically and at `/blog/your-post-slug`.

### Article art

Every article gets its own folded-paper object in the header and share image. Add one at `content/art/your-post-slug.json`; without it, the post uses `content/art/_universal.json`. See [`content/art/README.md`](content/art/README.md) for the drawing guide.

## Checks

```bash
npm run typecheck
npm run lint
npm run build        # also validates the blog posts
npm run seo:check http://localhost:3000
```

## Deploying

`main` is production: a push deploys to [devrob.in](https://devrob.in) on Vercel.

## Project layout

```
app/                # App Router pages: home, blog, work, services, about, llms.txt, sitemap
components/
  sea/              # The scenes: folding robin, sea floor, paper objects, dive log
  writing/          # The shoal of article fish
  layout/           # Nav and footer
content/
  blog/             # MDX articles
  art/              # One paper object per article, plus a drawing guide
lib/                # Posts, work, services, timeline and SEO data
app/globals.css     # Design tokens, scene styles and the article reading styles
```

## License

Code is under the [MIT License](LICENSE). Articles under `content/` and photos of Robin in `public/` are © Robin Dhiman, all rights reserved.
