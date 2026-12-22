import { anchors } from '@mdsvex/plugin-anchors';
import { external_links } from '@mdsvex/plugin-external-links';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { createHighlighter, type BundledLanguage } from 'shiki';
import { defineConfig } from 'vite';

const langs: BundledLanguage[] = ['dart', 'sh'];
const [light, dark] = ['catppuccin-latte', 'dracula-soft'];
const highlighter = await createHighlighter({ themes: [light, dark], langs });

await highlighter.loadLanguage(...langs);

export default defineConfig({
  plugins: [
    mdsvex({
      extensions: ['.svx'],
      templates: { default: '#lib/mdsvex/mdsvex.svelte' },
      plugins: [
        // makes headings with ids clickable, styled by .linkable-heading in global css
        anchors({ attrs: { class: 'linkable-heading' } }),
        external_links({ target: '_blank' }),
      ],
      heading_ids: true,
      smart_punctuation: true,
      links: {
        base: { import: 'resolve', from: '$app/paths' },
      },
      math: { renderer: 'katex' },
      highlight: (code, { lang, inline }) => {
        // TODO: highlighting for inline code spans
        if (inline) return null;

        return highlighter.codeToHtml(code, { lang: lang || 'text', themes: { dark, light } });
      },
    }),
    sveltekit({
      preprocess: [vitePreprocess()],
      adapter: adapter({
        pages: 'build',
        assets: 'build',
        fallback: '404.html',
        precompress: false,
        strict: true,
      }),

      paths: {
        base: process.argv.includes('dev') ? '' : (process.env.BASE_PATH as `/${string}`),
      },
    }),
  ],
});
