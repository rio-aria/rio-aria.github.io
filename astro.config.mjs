// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

// https://astro.build/config
export default defineConfig({
	integrations: [mdx()],
	markdown: {
		rehypePlugins: [
			rehypeSlug,
			[
				rehypeAutolinkHeadings,
				{
					behavior: 'append',
					properties: {
						className: ['heading-anchor'],
						ariaLabel: 'Permalink to section',
					},
					content: {
						type: 'element',
						tagName: 'span',
						properties: { className: ['icon-link'], 'aria-hidden': 'true' },
						children: [],
					},
				},
			],
		],
	},
	vite: {
		plugins: [tailwindcss()],
	},
});