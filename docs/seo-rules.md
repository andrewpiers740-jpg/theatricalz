# Theatricalz SEO, GEO & Keyword Mapping Rules

Owner's rules. Apply them automatically to every SEO, content, technical and AI-visibility task.
Never deployed (lives in `docs/`). Where a rule conflicts with CLAUDE.md (title ≤60 chars, meta ~150 chars, no invented facts, review data untouchable, edit config not generated files), CLAUDE.md wins.

## Project settings
- Site-wide primary focus keyword: **cameras for sale** — owned by the **homepage (`/`)**.
- Keyword Difficulty **0–32%** (changed 2026-11-17). Search volume **≥ 20**. Prefer low KD + high volume.
- Go through **pages 1–5** of every seed search.
- Keywords come only from the owner's CSV files or Semrush link. Never estimate volume or KD.
- Semrush notes: old Keyword Magic Tool → "Update metrics", then "Keywords on this page", until rows show "Now", then select; search from the Groups view. Keyword Magic Tool 2.0 / keyword-explorer → no refresh needed.
- If Semrush times out, wait for a new link.

## Working method
- Split work into the smallest possible batches. Double-check after every batch. Never break anything.
- Say when CSV files or a Semrush link are needed.
- After every batch report each keyword with: intent, search volume, KD, and where it was placed.
- **Commit only after the owner approves the batch.** Never invent facts, reviews or statistics.

## Keyword uniqueness and reuse (added 2026-12-15)
- **Never two or more pages, posts, products, categories or brand pages with the same primary focus keyphrase.** One primary per URL, and no primary is shared. `docs/keyword-map.md` is the registry: check it before assigning any primary and update it with every batch.
- A page's primary focus keyphrase **may be used as a secondary keyword on any other** page, post, product, category or brand page.
- A secondary keyword may be used on as many pages, posts, products, categories and brand pages as it fits naturally, as long as it does not stuff the content. The 3% combined secondary density cap still applies.
- Paginated (`/page/n`) and filtered variants are not separate pages for this rule; they canonicalise to their parent.

## Fallback primaries and category intent (added 2026-12-15)
- **No matching phrase?** If no keyword matches a page, post, category, brand or product name, use every other way to find a suitable primary: closely related terms, **misspellings** with the same meaning, and terms describing the product, its use and its users. For these fallback primaries the intent and KD rules (rule 1 and rule 2) do not have to be followed. Prefer the best available volume, and still keep one unique primary per URL.
- **Fallback keywords must exist in the collected Semrush data** (`docs/keywords/semrush-au.jsonl`). Never invent or guess one. If the file has nothing usable for a page, say so and collect more Semrush data first (added 2026-12-16).
- **Category pages:** the primary should be **navigational**. If no navigational keyword is suitable, fall back to a suitable **transactional or commercial** keyword.
- **Only exclusion (2026-12-16):** never exclude a keyword for any other reason (used, second-hand, DSLR, CCTV, city, shop/store, etc.). Exclude only keywords of competitor sellers/shops that carry their business name.
- Navigational keywords must not be competitor brand names (misleading and a trademark risk).

## 1. Keyword selection
Search by brand, product, category and subcategory (and niche terms). Apply the settings above.

## 2. Primary keyphrase intent
- Pages & products: transactional or commercial (transactional first).
- Categories, subcategories & brand pages: navigational, transactional or commercial (navigational first).
- Blog posts: informational + transactional or informational + commercial first, then commercial or transactional.

## 3. Secondary keywords
- Products, categories, subcategories, brand pages: 5–10, transactional or commercial only.
- Pages & blog posts: 10–15, including transactional and commercial, exactly 2 navigational and 2 informational (high volume, low KD).
- Blog posts: include 4 product primary keywords as secondaries, each linked to its product.

## 4. Where keywords appear
- Primary: H1 (mandatory), SEO title (near the start), meta description, URL slug, first paragraph / first 10%, body, some H2/H3, image alt text, tags (the site has no tag system, so skip unless added), image file names/URLs, FAQ.
- Secondary: meta description, tags (as above), H2/H3, image alt, body/product description, FAQ.

## 5. Density
Primary 2%. Secondary 3% combined. Natural language, no stuffing.

## 6. LSI
Use synonyms and related subtopics; group related terms into one cluster per page.

## 7. SEO title
Primary near the start, 1–2 buy-intent power words (Buy, Get, Shop, Order, Exclusive, Best, Premium, Deal, Save, Official…), compelling, ≤60 characters.

## 8. Headings
One H1 containing the primary. H1 → H2 → H3, never skipping. Secondaries in some H2/H3. Many headings written as real questions.

## 9. Minimum length
Blog posts 1500+ words. Pages 600+. Products 400+. Categories, subcategories and brand pages 300+.

## 10. Categories, subcategories & brand pages
Treated alike. Unique 300+ word description, primary in H1 and throughout, 5–10 transactional/commercial secondaries, FAQ containing the primary, no thin or generic copy, written to drive product discovery and purchase.

## 11. Answer-first structure
Open each important section (especially under H2s) with a direct, self-contained 40–60 word answer. Most important claim first. Short, fact-dense, citable paragraphs.

## 12. FAQ (mandatory on every page, post, product, category, subcategory, brand page)
Contains the primary and several secondaries, overcomes buying objections, clear Q&A format.

## 13. Data, quotes, citations
Specific, verifiable statistics, data, quotes and inline citations. Only real, sourced facts; never invented.

## 14. Products
400+ unique words, rich Product schema (price, availability, SKU, brand, GTIN/MPN when available, shipping details, priceValidUntil where relevant), MerchantReturnPolicy, key attributes, sales-focused copy and CTAs. AggregateRating/Review only from the client's own review data, which stays untouched.

## 15. Entity, brand & E-E-A-T
Consistent brand facts everywhere, Organization schema with sameAs, Author/Person schema on posts, strong About/Contact/Shipping/Returns/Privacy pages.

## 16. Freshness & governance
Visible "Last Updated" dates on important pages, regular refreshes, update schema `dateModified` on meaningful changes, watch keyword cannibalisation, improve or noindex thin/outdated content.

## 17. Topical authority & internal linking
Pillar + cluster structure, strategic links between products, categories, subcategories, brands and posts, 4 product links per blog post on the product secondaries, no orphan pages.

## 18. Technical SEO
Clean crawl paths, correct canonicals (variants, filters, pagination), control faceted/parameter URLs, noindex low-value pages (cart, checkout, account, thank-you, thin filters), clean sitemap referenced in robots.txt, crawl-budget management, key content in plain HTML.

## 19. AI bots & agent readiness
Allow OAI-SearchBot, ChatGPT-User, PerplexityBot/Perplexity-User, Claude-SearchBot/Claude-User, Googlebot, Bingbot. Make a deliberate choice on training bots (currently `ai-train=no` in robots.txt). Content structured for agents: clear comparisons, pros/cons, steps, decision criteria.

## 20. Speed & Core Web Vitals
LCP < 2.5s, INP < 200ms, CLS < 0.1. Optimised images (AVIF/WebP, sizing, lazy loading, descriptive file names), minimal deferred JS/CSS, good TTFB, caching/CDN, optimised fonts, few third-party scripts, mobile first.

## 21. UX & conversion
Clear hierarchy and CTAs, trust signals, scannable pages, low friction, excellent mobile, guide toward purchase.

## 22. Schema
Product + Offer + MerchantReturnPolicy, FAQPage, Organization + sameAs, BreadcrumbList, Article/BlogPosting, Review/AggregateRating when available. Consistent with visible content; validate regularly.

## 23. Off-page
Support quality backlinks, brand mentions, consistent entity signals, authentic reviews.

## 24. Measurement
Track rankings, traffic, conversions and revenue; test real buyer prompts in ChatGPT, Perplexity, Gemini and Google AI Overviews; monitor Search Console and Bing Webmaster Tools; watch Core Web Vitals; correct AI hallucinations about the brand through content.

## 25. International
Keep URL and content structure ready for hreflang.

## 26. Sales focus
Every piece of content reduces objections, highlights benefits, builds trust and guides to purchase, in natural, persuasive, extractable writing.
