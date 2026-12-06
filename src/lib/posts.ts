import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export interface TocHeading {
  depth: number;
  slug: string;
  text: string;
}

export type PostLang = 'en' | 'vi';

export interface PostGroup {
  slug: string;
  en?: Post;
  vi?: Post;
  primary: Post;
}

/** Shared URL slug for both language versions of a post. */
export function postSlug(post: Post): string {
  return post.data.translationKey ?? post.id.replace(/\.(en|vi)$/, '');
}

export function postLang(post: Post): PostLang {
  return post.data.lang ?? (post.id.endsWith('.vi') ? 'vi' : 'en');
}

/** Every published entry (both language versions), newest first. */
export async function getAllPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** EN + VI versions grouped by shared slug; EN is primary when present. */
export async function getPostGroups(): Promise<PostGroup[]> {
  const posts = await getAllPosts();
  const groups = new Map<string, PostGroup>();
  for (const post of posts) {
    const slug = postSlug(post);
    const group = groups.get(slug) ?? { slug, primary: post };
    if (postLang(post) === 'en') group.en = post;
    else group.vi = post;
    group.primary = group.en ?? group.vi ?? post;
    groups.set(slug, group);
  }
  return [...groups.values()].sort(
    (a, b) => b.primary.data.date.valueOf() - a.primary.data.date.valueOf(),
  );
}

/** One entry per post (the primary language version), newest first. */
export async function getPosts(): Promise<Post[]> {
  const groups = await getPostGroups();
  return groups.map((group) => group.primary);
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

/** ASCII slug for URLs: "Giới thiệu" -> "gioi-thieu". */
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
