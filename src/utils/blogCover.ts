import type { ImageMetadata } from 'astro';
import type { CollectionEntry } from 'astro:content';

// Covers live in public/ (articles link to them directly). Importing them here
// lets Astro generate small responsive WebP versions for card previews.
const covers = import.meta.glob<{ default: ImageMetadata }>('/public/images/blog/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

const COVER_PATTERN = /!\[([^\]]*)\]\((\/images\/blog\/[^)\s]+\.(?:jpe?g|png|webp))\)/;

/** The cover is the first photo in the article body, so posts need no extra frontmatter. */
export function getBlogCover(post: CollectionEntry<'blog'>): { src: ImageMetadata; alt: string } | null {
  const match = post.body?.match(COVER_PATTERN);
  const image = match && covers[`/public${match[2]}`];
  return image ? { src: image.default, alt: match[1] } : null;
}
