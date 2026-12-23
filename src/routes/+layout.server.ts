import { languageReviewMetadataSchema, postMetadataSchema } from '#lib/content-schema.ts';

const postMetadata = import.meta.glob<unknown>('../posts/*.svx', {
  eager: true,
  query: '?metadata',
  import: 'metadata',
});
const languageReviews = import.meta.glob<unknown>('./languages/reviews/*.svx', {
  eager: true,
  query: '?metadata',
  import: 'metadata',
});

for (const metadata of Object.values(postMetadata)) {
  postMetadataSchema.parse(metadata);
}
for (const metadata of Object.values(languageReviews)) {
  languageReviewMetadataSchema.parse(metadata);
}

export const load = () => ({});
