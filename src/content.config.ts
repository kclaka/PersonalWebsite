import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			/** Set when a post is corrected or substantially revised. */
			updatedDate: z.coerce.date().optional(),
			/** An image next to the post, relative to the post file. Also used as its social preview. */
			heroImage: image().optional(),
			heroImageAlt: z.string().optional(),
			/** Drafts render in `astro dev` but are left out of production builds, the sitemap, and RSS. */
			draft: z.boolean().default(false),
			tags: z.array(z.string()).default([]),
			author: z.string().default('Kenny Igbechi'),
		}),
});

export const collections = { blog };
