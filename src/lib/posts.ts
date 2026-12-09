import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export interface TocHeading {
  depth: number;
  slug: string;
  text: string;
}

/** Canonical URL slug for a post. */
export function postSlug(post: Post): string {
  return post.id;
}

/** Every published post, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Rough word count: strips code blocks, HTML tags and Markdown symbols. */
export function wordCount(body = ''): number {
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~|=-]/g, ' ');
  return plain.trim().split(/\s+/).filter(Boolean).length;
}

/** Estimated reading time, at least 1 minute. */
export function readingTime(body = ''): number {
  return Math.max(1, Math.round(wordCount(body) / 200));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

/** ASCII slug for URLs: "Linear Algebra" -> "linear-algebra". */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Days the blog has been running since the first post. */
export function daysRunning(posts: Post[]): number {
  if (posts.length === 0) return 0;
  const first = Math.min(...posts.map((p) => p.data.date.valueOf()));
  return Math.max(1, Math.ceil((Date.now() - first) / 86_400_000));
}
