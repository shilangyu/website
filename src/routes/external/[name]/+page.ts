import { routes } from '#lib/routes.ts';
import { normalizeUrl } from '#lib/utils.ts';
import { error, redirect } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';

// I give out urls that might redirect to some more elaborate urls. This page redirects those urls to the final destination.
const redirects: Record<string, string> = {
  wellingtons: routes.random.wellingtons,
};

export const load: PageLoad = ({ params }) => {
  const destination = redirects[params.name];
  if (!destination) error(404, 'Not found');

  redirect(301, normalizeUrl(destination));
};

export const entries: EntryGenerator = () => {
  const entries = Object.keys(redirects).map((source) => ({ name: source }));

  return entries;
};
