import { PAGES, imageFor } from '../lib/site.mjs';
import { SITE } from '../config.mjs';
export function GET() {
  const entries = [{ url: '/', img: '/images/home.webp' }, ...PAGES.map((p) => ({ url: p.url, img: imageFor(p.url) })), { url: '/sitemap', img: null }];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.map((e) => `  <url><loc>${SITE.url}${e.url === '/' ? '/' : e.url}</loc><lastmod>${SITE.updated}</lastmod>${e.img ? `<image:image><image:loc>${SITE.url}${e.img}</image:loc></image:image>` : ''}</url>`).join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
