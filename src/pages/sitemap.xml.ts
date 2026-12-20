// XML sitemap for this site's pages. The Astra3 and Project BloodLine sites,
// which share this origin, list their own pages in their own sitemaps (see robots.txt).
import type { APIRoute } from 'astro';
import { SITE_URL } from '../data/site';
import { DATE_MODIFIED } from '../lib/schema';

const pages = ['/', '/about/', '/research/', '/publications/', '/presentations/', '/experience/', '/honors/', '/projects/', '/cv/', '/contact/', '/accessibility/', '/privacy/', '/terms/'];

export const GET: APIRoute = () => {
  const urls = pages
    .map((p) => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${DATE_MODIFIED}</lastmod>\n  </url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
