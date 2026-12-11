import { SITE } from '../config.mjs';
const strip = (s) => String(s).replace(/<[^>]+>/g, '');
export const faqSchema = (items) => (items?.length ? { '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) } : null);
export function pageSchema(p, image) {
  const url = `${SITE.url}${p.url}`;
  const img = `${SITE.url}${image}`;
  if (p.kind === 'article' || p.kind === 'guide') {
    return { '@type': 'Article', headline: p.h1, description: p.description, image: img, datePublished: p.published || SITE.published, dateModified: p.updated || SITE.updated, mainEntityOfPage: url, author: { '@type': 'Person', '@id': `${SITE.url}/author/david-f#person`, name: SITE.publisher, url: `${SITE.url}/author/david-f` }, publisher: { '@id': `${SITE.url}/#organization` } };
  }
  if (p.kind === 'test' || p.kind === 'tool') {
    return { '@type': 'WebApplication', name: p.nav || p.h1, url, description: p.description, image: img, applicationCategory: p.kind === 'test' ? 'HealthApplication' : 'DesignApplication', operatingSystem: 'Any (web browser)', browserRequirements: 'Requires JavaScript', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': `${SITE.url}/#organization` } };
  }
  if (p.kind === 'hub') return { '@type': 'CollectionPage', name: p.h1, url, description: p.description, image: img };
  return { '@type': 'WebPage', name: p.h1, url, description: p.description, lastReviewed: p.updated || SITE.updated };
}
