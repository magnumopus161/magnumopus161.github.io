import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { url } from '../lib/url';

export const GET: APIRoute = async () => {
  const posts = await getPosts();

  const items = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    category: post.data.category,
    url: url(`posts/${post.id}/`),
  }));

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
