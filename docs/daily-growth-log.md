# Daily growth log

## 2026-12-11
- New page: /blog/tetrachromacy (four-cone vision, the carrier link, why no screen-based test can detect it). Chosen from a content gap: the site mentioned tetrachromat women only in passing.
- Updated: /blog/can-women-be-color-blind. New title and description, five-question FAQ (with FAQPage schema), link to the new page, updated date. Fixed an FAQ answer that implied a color blind father in the "father is not color blind" case.
- Site improvement: per-page publish and review dates. Articles now take `published` / `updated` from page data in Article schema (datePublished/dateModified), article:published_time meta and the byline (shown as "Published ... · Last reviewed ..." when they differ); WebPage lastReviewed is no longer a fixed date. SITE.published holds the launch date default.
- GSC: https://colorblindtest.one/ URL-prefix property returned 403; sc-domain:colorblindtest.one is readable but had no rows for Nov 11 to Dec 9, so choices came from content gaps.

## 2026-12-12
- New page: /blog/deuteranomaly (the green-weak, most common type: what changes, mild to severe grading, anomaloscope and arrangement tests, deuteranomaly vs deuteranopia table, what helps). GSC: "deuteranomaly" sat at position ~48 and "deuteranomaly vs deuteranopia" at ~10 on the combined /blog/deuteranopia page; no page targeted the term alone. Linked from /blog/deuteranopia, /blog/red-green-color-blindness and /blog/types-of-color-blindness.
- Updated: /blog/ishihara-test-explained (323 impressions, avg position 18.5; "ishihara test" 258 impressions at ~10.9). New title, description and intro; removed duplicated history and plate-type sections; added how the test is given and a scoring table from Ishihara's 14-plate instructions (cited); "what it cannot tell you" section; 5-question FAQ (FAQPage schema); links to the new deuteranomaly page; updated date.
- Site improvement: palette checker accepts ?colors= in the URL (2 to 10 hex codes, up from 8), keeps the address in sync after a check, and has a "Copy link to this palette" button, so palettes can be shared and linked to an exact result. Generic data-copy buttons added to tools.mjs.
- Linkable content: /color-tools/color-blind-safe-palettes. Okabe-Ito and five Paul Tol palettes with hex codes, simulated protan/deutan/tritan swatches, copy buttons, one-click checks, and an original measurement table (smallest pairwise CIE76 ΔE after Machado 2009 simulation, computed at build time) against Matplotlib tab10 as a baseline (4.8 protan, 7.3 deutan). Sources listed on the page. Linked from the palette checker and /blog/designing-for-color-blindness.
- GSC: sc-domain:colorblindtest.one returned 338 query/page rows for Nov 12 to Dec 11 (data_state all); URL-prefix properties still 403.
