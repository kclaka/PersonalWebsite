import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * Every post that should be built, newest first. Drafts are included only in
 * `astro dev`, so a draft never reaches a production page, the sitemap, or RSS.
 */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** A post's path, with the trailing slash the site uses everywhere. */
export function postPath(post: Post): string {
	return `/blog/${post.id}/`;
}

export const SITE_DESCRIPTION =
	'Writing about distributed systems, data infrastructure, and software engineering.';

// Frontmatter dates are midnight UTC. Formatting them in the build machine's
// time zone shows the previous day anywhere west of UTC, so always use UTC.
const LONG = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const SHORT = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** "February 22, 2026" */
export const formatLong = (date: Date) => LONG.format(date);
/** "Feb 22, 2026" */
export const formatShort = (date: Date) => SHORT.format(date);
