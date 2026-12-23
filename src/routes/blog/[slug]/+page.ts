import { error } from '@sveltejs/kit';
import { posts } from '../posts';
import type { EntryGenerator, PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
  // support both /blog/post and /blog/post.html
  const slug = params.slug.replace(/.html$/, '');
  const post = posts.find((p) => p.name === slug);
  if (!post) {
    throw error(404, `Could not find blog "${params.slug}"`);
  }

  const [content, headings] = await Promise.all([post.loadContent(), post.loadHeadings()]);

  return {
    name: post.name,
    meta: post.meta,
    headings,
    content,
  };
};

export const entries: EntryGenerator = () => {
  const slugs = posts.map((p) => ({ slug: p.name }));

  return slugs;
};
