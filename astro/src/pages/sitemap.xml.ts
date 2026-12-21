// 検索エンジンにページの一覧を伝える sitemap.xml。いまのサイトには無かったもの
import type { APIRoute } from 'astro';
import { posts, tools, postPath } from '../data';
import { SITE_URL } from '../site';

export const GET: APIRoute = () => {
  const paths = ['/', ...(tools.length ? ['/tools'] : []), ...posts.map(postPath)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
