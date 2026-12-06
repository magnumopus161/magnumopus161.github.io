import type { APIRoute } from 'astro';
import { getAllPosts, postLang, postSlug } from '../lib/posts';
import { url } from '../lib/url';

export const GET: APIRoute = async () => {
  const posts = await getAllPosts();

  const items = posts.map((post) => {
    const lang = postLang(post);
    return {
      title: post.data.title,
      description: post.data.description,
      category: post.data.category,
      lang,
      url: url(`posts/${postSlug(post)}/`) + (lang === 'vi' ? '?lang=vi' : ''),
    };
  });

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
