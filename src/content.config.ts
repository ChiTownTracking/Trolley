import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// `category` is a free string (not an enum) so new categories — Weddings,
// Corporate, Christmas, etc. — can be added later just by using a new slug
// in frontmatter plus a matching entry in `guideCategories` (src/data/guides.ts).
const guides = defineCollection({
  loader: glob({ base: './src/content/guides', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    /** Optional search-result title; the visible article title remains unchanged. */
    seoTitle: z.string().optional(),
    excerpt: z.string(),
    /** Optional search-result description; cards continue to use the excerpt. */
    metaDescription: z.string().optional(),
    category: z.string().default('guides'),
    cover: image(),
    coverAlt: z.string(),
    /** Optional tighter crop shown on narrow screens instead of `cover`. */
    coverMobile: image().optional(),
    date: z.coerce.date(),
    /** Date of a substantive article update, shown to readers and in article metadata. */
    updatedDate: z.coerce.date().optional(),
    readTime: z.string(),
    author: z.string().default('ChiTown Trolley'),
    /** Manually pin an article as the index page's featured block. */
    featured: z.boolean().default(false),
    /** The body supplies its own breadcrumb, H1, byline, hero image and jump
     * links, so the guide template skips its versions of those elements. */
    selfContained: z.boolean().default(false),
    /** Full-size social share image under public/, used instead of `cover`. */
    socialImage: z.object({
      src: z.string(),
      width: z.number(),
      height: z.number(),
      alt: z.string(),
    }).optional(),
    /** Article JSON-LD used in place of the template's generated BlogPosting. */
    structuredData: z.record(z.string(), z.unknown()).optional(),
  }),
});

export const collections = { guides };
