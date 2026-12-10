import type { APIRoute } from 'astro';
import { absolute, indexablePaths } from '~/seo';

export const GET: APIRoute = () => {
  const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const entries = indexablePaths.map(path => '<url><loc>' + escapeXml(absolute(path)) + '</loc></url>').join('\n');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '\n</urlset>\n', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
