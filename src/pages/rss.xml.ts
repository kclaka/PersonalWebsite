import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { render } from 'astro:content';
import { getContainerRenderer as mdxRenderer } from '@astrojs/mdx/container-renderer';
import { getPosts, postPath, SITE_DESCRIPTION } from '../lib/posts';

/**
 * Prepares a post's rendered HTML for feed readers, which have no stylesheet
 * and resolve relative URLs unreliably.
 */
function forFeed(html: string, site: URL): string {
	return (
		html
			// Diagrams carry a phone-width copy that CSS hides on the site.
			.replace(/<svg[^>]*data-variant="narrow"[\s\S]*?<\/svg>/g, '')
			.replace(/<style[\s\S]*?<\/style>/g, '')
			.replace(/<script[\s\S]*?<\/script>/g, '')
			// Root-relative links and images -> absolute.
			.replace(/(href|src)="\/(?!\/)/g, `$1="${site.origin}/`)
			.replace(/srcset="([^"]*)"/g, (_, set: string) =>
				`srcset="${set.replace(/(^|,\s*)\/(?!\/)/g, `$1${site.origin}/`)}"`,
			)
	);
}

export async function GET(context: APIContext) {
	const site = context.site!;
	const posts = await getPosts();
	const container = await AstroContainer.create({ renderers: await loadRenderers([mdxRenderer()]) });

	const items = await Promise.all(
		posts.map(async (post) => {
			const { Content } = await render(post);
			const html = await container.renderToString(Content);
			return {
				title: post.data.title,
				pubDate: post.data.pubDate,
				description: post.data.description,
				link: postPath(post),
				categories: post.data.tags,
				content: forFeed(html, site),
			};
		}),
	);

	return rss({
		title: 'Kenny Igbechi',
		description: SITE_DESCRIPTION,
		site,
		items,
		customData: '<language>en-us</language>',
	});
}
