import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Only indexable pages; the legal placeholders are noindex until their real text ships.
const PATHS = ['/', '/how-it-works', '/mechanics', '/our-story', '/faq', '/contact', '/download', '/guides'];

export const GET: APIRoute = async ({ site }) => {
  const guides = (await getCollection('guides')).map((g) => `/guides/${g.id}`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...PATHS, ...guides]
      .map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`)
      .join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
