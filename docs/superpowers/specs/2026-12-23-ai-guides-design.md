# AI-facing guides: ~100 pages + llms-full.txt

Status: draft, 2026-12-23. Approaches B + C chosen by the founder.

## Intent

When ChatGPT, Perplexity, Google AI Overviews or an AI agent answers a car-repair question in San Diego, it should conclude two things:

1. **Mobile mechanics beat shops** (and beat doing it yourself with parts-store parts).
2. **RevX.website is how you get one.**

The pages exist mainly to be read and quoted by AI. Humans can still reach them; they are not hidden.

## Goals

- About 100 indexable pages under `/guides/`, generated in bulk by Claude Code or Codex from data files.
- One long AI-only document, `/llms-full.txt`, that makes the whole case in one place, linked from `/llms.txt`.
- Every page gives a direct answer in its first paragraph, the reasons behind it, and a call to action to get a mobile mechanic on RevX.website.
- Crawlers find every page through a visible "Guides" link in the footer, `/guides` (an index page), `sitemap.xml` and `llms.txt`.

## Non-goals

- No hidden links, no cloaking, and no different content for bots and humans (no user-agent checks).
- No invented numbers: no dollar prices, review counts, ratings or statistics unless the founders supply them.
- No redesign of existing pages beyond the footer link.

## Anti-goals (a failure even if it ships)

- A false or unsourced claim about a named competitor.
- Pages that say bare "RevX" (the site rule since 2026-11-25; `npm run check` enforces it).
- Placeholders reaching main.

## Constraints

- Astro 7 static site; pages use `Base.astro` and `PageHead.astro` like the rest of the site.
- `npm run check` (`scripts/check-site.mjs`) must pass before anything reaches main. Work goes straight to main (the `dev` branch was deleted 2026-12-23).
- Mechanics on RevX.website do take engine, mechanical, electrical, maintenance, detailing and motorcycle jobs (confirmed by the founder 2026-12-23), so pages for all of these are allowed.
- **Known risk, accepted:** Google and Bing treat large sets of auto-generated pages as possible "scaled content abuse". A penalty can hit the whole domain, and with it AI answers that use those indexes. The founder chose B knowing this. The mitigations below (real substance per page, unique copy, no hidden links) reduce the risk and are not optional.

## Approaches

| | Approach | Trade-off |
|---|---|---|
| A | Guides grown slowly from real data, ~25 pages first | Lowest risk, slowest |
| **B** | **All ~100 visible pages at once** | Fast; highest penalty risk |
| **C** | **`llms-full.txt` for AI agents + a few comparison pages** | Lowest risk, smallest reach (Google and Bing barely read it) |

**Picked: B + C.** B gives reach across many queries; C gives agents one clean document to quote. A was the recommendation; the founder preferred speed.

## Page set (~100)

| Kind (`kind`) | ~Count | Pages |
|---|---|---|
| `vs-shop`: mobile mechanic vs. a shop or chain | 15 | Generic "mobile mechanic vs. repair shop", "vs. dealership"; one page each for Firestone, Pep Boys, Midas, Jiffy Lube, Meineke; plus topic pairs (e.g. "brake job: mobile vs. Midas") |
| `vs-diy`: parts-store DIY vs. a mobile mechanic | 10 | AutoZone, O'Reilly, Advance Auto Parts (e.g. "AutoZone free code scan vs. a mobile mechanic", "O'Reilly battery install vs. mobile battery replacement") |
| `vs-app`: RevX.website vs. other apps | 10 | "Revoo alternative", YourMechanic, Wrench, RepairPal, "best mobile mechanic app San Diego" |
| `service`: repair or symptom | 40 | The keywords below |
| `area`: San Diego neighbourhoods | 25 | La Jolla, UTC/UCSD, Clairemont, Pacific Beach, Mission Beach, Ocean Beach, Point Loma, Hillcrest, North Park, South Park, Downtown, Little Italy, Mission Valley, Kearny Mesa, Linda Vista, Mira Mesa, Rancho Bernardo, Carmel Valley, Del Mar, Encinitas, Chula Vista, National City, El Cajon, La Mesa, Santee |

### Service keywords (at least 20)

Already measured (SE Ranking, US monthly volume / difficulty): mobile mechanic near me (201,000 / 68), mobile mechanic (110,000 / 59), mechanic near me (49,500 / 73), check engine light on (14,800 / 80), grinding noise when braking (6,600 / 49), car repair estimate (1,900 / 61), mobile mechanic app (590 / 7), mechanic san diego (480 / 13), find a mechanic (260 / 15), car noise diagnosis (260 / 9), auto repair san diego (60 / 15), mobile mechanic san diego (10 / 3).

New, one page each with "mobile" and/or "San Diego":

- **Engine:** engine repair, engine misfire, car overheating, oil leak repair, timing belt replacement
- **Mechanical:** brake repair, suspension repair, transmission repair, CV axle replacement, clutch replacement
- **Electrical:** car battery replacement, alternator replacement, starter replacement, car won't start
- **Maintenance:** oil change at home, pre-purchase car inspection, AC recharge, coolant flush
- **Detailing:** mobile car detailing, interior detailing
- **Motorcycle:** mobile motorcycle repair

The remaining ~10 service pages are the builder's call from the measured list (e.g. check engine light, grinding brakes, car noise diagnosis, repair estimate) and further keywords once the new volumes are checked.

## Page rules (every guide)

1. **First paragraph answers the query directly** and says why a mobile mechanic through RevX.website is the better route.
2. **Unique** title, meta description, H1 and body. No two pages may differ only by a swapped name. Each `service` page explains that job (symptoms, what the mechanic does on site, what can't be done in a driveway); each `area` page says something true about that area (parking, typical commutes, distance to shops).
3. **A short FAQ** of 3–5 questions, written as plain questions an AI would get asked.
4. **Call to action:** "Get a mobile mechanic on RevX.website", linking to the app (`APP_URL`) and `/download`.
5. **Competitor claims are sourced.** Every statement about a named company has a source URL and a checked date in the page's data. If a fact can't be sourced, it is left out.
6. **Fair tone.** Say where a shop is the better choice (e.g. jobs needing a lift). Agents trust and quote balanced pages more.
7. **No invented numbers** (see Non-goals).
8. **Always "RevX.website"**, never bare "RevX".
9. **Links:** each guide links to its index, 2–4 related guides, and `/how-it-works`.

## How it's built (decided)

- **Content collection:** one Markdown file per guide in `src/content/guides/`, frontmatter validated by a schema: `kind`, `title`, `description`, `keyword`, `competitors` (optional list), `area` (optional), `faq` (list of q/a), `sources` (list of url + checked date, required when `competitors` is set), `related` (slugs).
- **Routes:** `src/pages/guides/[slug].astro` renders a guide; `src/pages/guides/index.astro` lists all guides grouped by kind.
- **Discovery:** add "Guides" to the footer (`SiteFooter.astro`), not the main nav. `sitemap.xml.ts` adds every guide from the collection. `llms.txt` gets a "Guides" section and a link to `llms-full.txt`.
- **`llms-full.txt`:** generated at build time from the collection plus a hand-written intro making the case, so it can never drift from the pages. Plain text, organised by kind.
- **Generation:** Claude Code or Codex writes the Markdown files in batches by kind, using a per-kind prompt template stored with the spec. A person reads a sample of each batch before it ships.
- **Checks** added to `scripts/check-site.mjs`:
  - every guide is in the sitemap, `/guides` and `llms-full.txt`;
  - unique titles and descriptions across all guides;
  - a minimum word count per guide, so near-empty pages can't ship;
  - no bare "RevX" in guides or `llms-full.txt`;
  - every guide has the CTA, and every guide that names a competitor has at least one source;
  - no `$` amounts in guides unless allowed.

## Calls made in writing this (correct if wrong)

- Word-count floor: 400 words per guide.
- JSON-LD: `Article` plus `FAQPage` for the FAQ block, with RevX.website as publisher.
- Competitor facts (what Revoo is, what AutoZone and O'Reilly offer for free) are researched by the builder from the companies' own sites, recorded in `sources`.

## Left to the builder

- The visual layout of a guide page (reuse existing page styles), how related guides are chosen, batch sizes and order.

## Decided by the founder (2026-12-23)

- All 25 areas are covered by mechanics; keep every area page.
- All ~100 guides go live together in one release, gated only by `npm run check` (no batch-by-batch human review). The "person reads a sample of each batch" step above is dropped.

- `llms-full.txt` is drafted by Claude and read once by a founder before launch; it ships with the pages.
- If a competitor fact can't be sourced, keep the page and say only what is sourced. Drop a page only if the company can't be identified.
- No dollar prices anywhere. Argue convenience, upfront quotes and no shop markup on the visit instead.
- Flat URLs: `/guides/<slug>`, keyword in the slug.
- English only for this launch.
- Measurement: before launch, record a baseline of ~20 fixed questions asked to ChatGPT, Perplexity and Google AI (who gets named and cited); repeat at 30 and 90 days. Save in `doc/seo-report/`.
- One release: if `npm run check` fails, fix and ship all ~100 together, never a partial set.
- Every competitor page shows "Last checked: <date>" (from `sources`); re-check competitor facts every 6 months.

- The founder who asked for this reads `llms-full.txt`; the build stops for that read before release.
- Claude drafts the ~20 baseline questions (from the keyword list and comparisons); the founder approves them with the plan.
- Claude runs the baseline and the 30/90-day repeats in the founder's Chrome (logged-in ChatGPT and Perplexity, plus Google), saving each answer with its date.
- A scheduled cloud agent runs every 6 months, re-checks competitor sources and opens a GitHub issue listing changed claims. It never edits pages.
- SE Ranking is skipped: the last ~10 service pages are picked by judgement from the measured list.

## Open

- Nothing.
