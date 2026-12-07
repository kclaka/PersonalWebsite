import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postPath, SITE_DESCRIPTION } from '../lib/posts';

export async function GET(context: APIContext) {
	const posts = await getPosts();

	return rss({
		title: 'Kenny Igbechi',
		description: SITE_DESCRIPTION,
		site: context.site!,
		items: posts.map((post) => ({
			title: post.data.title,
			pubDate: post.data.pubDate,
			description: post.data.description,
			link: postPath(post),
			categories: post.data.tags,
		})),
		customData: '<language>en-us</language>',
	});
}
