# Daily growth log

## 2026-12-11
- New page: /blog/tetrachromacy (four-cone vision, the carrier link, why no screen-based test can detect it). Chosen from a content gap: the site mentioned tetrachromat women only in passing.
- Updated: /blog/can-women-be-color-blind. New title and description, five-question FAQ (with FAQPage schema), link to the new page, updated date. Fixed an FAQ answer that implied a color blind father in the "father is not color blind" case.
- Site improvement: per-page publish and review dates. Articles now take `published` / `updated` from page data in Article schema (datePublished/dateModified), article:published_time meta and the byline (shown as "Published ... · Last reviewed ..." when they differ); WebPage lastReviewed is no longer a fixed date. SITE.published holds the launch date default.
- GSC: https://colorblindtest.one/ URL-prefix property returned 403; sc-domain:colorblindtest.one is readable but had no rows for Nov 11 to Dec 9, so choices came from content gaps.
