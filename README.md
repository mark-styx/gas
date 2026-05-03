# Glue It & Screw It

The site at [glue-it-and-screw-it.com](https://glue-it-and-screw-it.com).
Honest woodworking projects, free PDF plans, and tool reviews.

## Stack

- [Astro](https://astro.build) (static-site generation, MDX)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Cloudflare Pages](https://pages.cloudflare.com) for hosting
- [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) (cookieless)

No backend, no Redis, no edge functions. Static HTML, deployed on push.

## Local development

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # production build → dist/
pnpm preview      # serve the production build locally
pnpm check        # typecheck Astro components
```

## Project layout

```
src/
  content/
    projects/   # build logs (MDX)
    reviews/    # tool / product reviews (MDX)
    plans/      # downloadable PDF plan listings (MDX)
  components/   # Astro components (TitleBlock, ReviewBlock, …)
  data/
    affiliates.ts   # ASIN-keyed product registry; only place that knows the affiliate tag
  layouts/
  pages/        # routes
  styles/
public/
  images/       # photos referenced from MDX
  plans/        # PDFs
  _headers      # Cloudflare Pages security + caching
  _redirects    # 301s, including gas-reviews.com cross-host
```

## Adding content

### A new project

1. Create `src/content/projects/<slug>.mdx`.
2. Front-matter must satisfy the `projects` schema in `src/content.config.ts`
   (title, description, date, plus optional difficulty/timeHours/estCost/etc.).
3. Set `draft: true` until you're done. Drafts are excluded from the index, sitemap, and RSS.

### A new review

1. Create `src/content/reviews/<slug>.mdx` (use `_template.mdx` as a starting point).
2. Required fields include `asin` (10 chars, A–Z/0–9). Add the product to
   `src/data/affiliates.ts` first; the schema will reject unknown ASINs at build time.

### Affiliate links

In MDX, write:

```mdx
import AffiliateLink from "~/components/AffiliateLink.astro";

<AffiliateLink asin="B00540JS7C" label="DeWalt sliding miter saw" />
```

The URL and tag are built in one place. Never paste a raw Amazon URL —
that bypasses the registry.

## Deploying

Cloudflare Pages, build command `pnpm build`, output directory `dist`.
That's it. Push to `main` triggers production deploy; PR pushes get
preview URLs.
