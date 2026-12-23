import { anchors } from '@mdsvex/plugin-anchors';
import { external_links } from '@mdsvex/plugin-external-links';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import katex from 'katex';
import { mdsvex, type ParsePlugin } from 'mdsvex';
import { createHighlighter, type BundledLanguage, type ShikiTransformer } from 'shiki';
import { defineConfig, type Plugin } from 'vite';

const langs: BundledLanguage[] = ['dart', 'sh'];
const [light, dark] = ['catppuccin-latte', 'dracula-soft'];
const highlighter = await createHighlighter({ themes: [light, dark], langs });

const woff2OnlyFonts = (): Plugin => ({
  name: 'woff2-only-fonts',
  enforce: 'pre',
  transform(source, id) {
    const file = id.split('?')[0].replaceAll('\\', '/');

    if (file.endsWith('/katex/dist/katex.min.css')) {
      return source.replace(
        /,url\([^)]+\.woff\) format\((['"])woff\1\),url\([^)]+\.ttf\) format\((['"])truetype\2\)/g,
        '',
      );
    }

    if (file.includes('/@fontsource/')) {
      return source
        .replace(/\/\* [^*]*-cyrillic(?:-ext)?-[^*]*\*\/\s*@font-face\s*\{[^}]*\}/g, '')
        .replace(/\/\* [^*]*-vietnamese-[^*]*\*\/\s*@font-face\s*\{[^}]*\}/g, '')
        .replace(/,\s*url\([^)]+\.woff\)\s*format\((['"])woff\1\)/g, '');
    }
  },
});

const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const headings: ParsePlugin = {
  name: 'toc',
  heading: {
    parse(node, ctx) {
      const renderHtml = (current: typeof node): string => {
        if (current.type === 'code_span') {
          const text = ctx.text(current);
          if (current.math) {
            const rendered = katex.renderToString(text, {
              displayMode: false,
              throwOnError: false,
            });
            return `<span class="math math-inline" translate="no">${rendered}</span>`;
          }

          return `<code>${escapeHtml(text)}</code>`;
        }

        let child = current.first_child;
        if (!child) return escapeHtml(ctx.text(current));
        let html = '';
        while (child) {
          html += renderHtml(child);
          child = child.next;
        }
        return html;
      };

      return () => {
        const id = node.attrs.id;
        if (node.depth === undefined || typeof id !== 'string' || !id) return;

        ctx.add('headings', {
          id,
          depth: node.depth,
          text: ctx.text(node),
          html: renderHtml(node),
        });
      };
    },
  },
};

// Svelte trims leading and trailing whitespace of elements outside of <pre>,
// while Shiki renders inline code as whitespace-padded token spans. Move that
// whitespace into text nodes between the spans, where Svelte keeps it.
const keep_inline_whitespace: ShikiTransformer = {
  name: 'keep-inline-whitespace',
  root(tree) {
    if (this.structure !== 'inline') return;

    tree.children = tree.children.flatMap((node) => {
      if (node.type !== 'element' || node.tagName !== 'span') return [node];

      const [child] = node.children;
      if (node.children.length !== 1 || child?.type !== 'text') return [node];

      const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(child.value);
      if (!match) return [node];

      const [, leading, text, trailing] = match;
      const nodes: typeof tree.children = [];
      if (leading) nodes.push({ type: 'text', value: leading });
      if (text) nodes.push({ ...node, children: [{ type: 'text', value: text }] });
      if (trailing) nodes.push({ type: 'text', value: trailing });
      return nodes;
    });
  },
};

export default defineConfig({
  plugins: [
    woff2OnlyFonts(),
    mdsvex({
      extensions: ['.svx'],
      templates: { default: '#lib/mdsvex/mdsvex.svelte' },
      plugins: [
        // makes headings with ids clickable, styled by .linkable-heading in global css
        anchors({ attrs: { class: 'linkable-heading' } }),
        external_links({ target: '_blank' }),
      ],
      parse_plugins: [headings],
      heading_ids: true,
      smart_punctuation: true,
      links: {
        base: { import: 'resolve', from: '$app/paths' },
      },
      math: { renderer: 'katex' },
      highlight: (code, { lang, inline }) => {
        if (inline) {
          if (!lang) return null;

          const html = highlighter.codeToHtml(code, {
            lang,
            themes: { dark, light },
            structure: 'inline',
            transformers: [keep_inline_whitespace],
          });

          return `<code class="shiki">${html}</code>`;
        }

        const html = highlighter.codeToHtml(code, {
          lang: lang || 'text',
          themes: { dark, light },
        });

        // Shiki marks code blocks as focusable (tabindex="0") so they can be
        // scrolled with the keyboard, which Svelte flags as a noninteractive
        // element with a tabindex.
        return `<!-- svelte-ignore a11y_no_noninteractive_tabindex -->${html}`;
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
