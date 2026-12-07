// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://kennyigbechi.com',
	// Cloudflare Pages serves every page from a directory and redirects
	// /blog/post to /blog/post/. Matching that here keeps internal links,
	// canonical URLs, the sitemap, and RSS on the same form, and makes
	// `astro dev` flag links that would cost a redirect in production.
	trailingSlash: 'always',
	integrations: [mdx(), sitemap()],
	vite: {
		plugins: [tailwindcss()],
	},
});
