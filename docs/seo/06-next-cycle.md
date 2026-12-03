# Next cycle — reinforce what works (December 2026 → February 2027)

- **Status**: Draft (proposed 2026-12-02, awaiting product-owner go)
- **Package(s) concerned**: `website-ui-color-palette`; `web-ui-color-palette` and `ui-ui-color-palette` for the embed; off-site listings (manual)
- **Related spec**: [README.md](README.md), [reports/2026-11.md](reports/2026-11.md), [03b-blog-media.md](03b-blog-media.md), [03c-blog-wave-2.md](03c-blog-wave-2.md), [04-off-site-authority.md](04-off-site-authority.md), [05-optimization-loop.md](05-optimization-loop.md), `../specs-ui-color-palette/02-features/palette-embed.md`

## Problem

The program works. In 28 days to 2026-11-29 the site gets 163 clicks, against 107 in the six months before the baseline. In the last week, clicks run ~6.5 times and impressions ~17 times the September–October rate, and the site now gets ~90% of clicks instead of ~35%. See [reports/2026-11.md](reports/2026-11.md).

The growth is fragile on five points:

1. **No content after 2026-12-22.** Wave 1 ends then, and wave 2 is not planned.
2. **Pages stall around position 10.** The glossary gets 43% of impressions at a 0.6% CTR. At that position the CTR is normal, so only a better position will bring clicks.
3. **Measurement is half done.**
   - The AI-citation panel has never been run.
   - There is no Bing setup, no IndexNow and no UTM parameters on install CTAs.
   - Only the domain property is exported, without a query × page view.
   
   As a result, neither GEO nor installs from the site can be measured.
4. **No off-site authority.**
   - The brand is at position 17.6 for its own name, "ui color palette".
   - The MCP server and the Claude plugin are not listed in any registry that is tracked.
5. **Eight media items are still open from wave 1.** Three of them belong to articles that go live in December.

The **palette embed** (v1 on `feat/palette-embed`, not deployed yet) is about to ship. It can show live palettes in the site's own pages and spread the brand to third-party pages. In its v1 form, though, it brings **no backlink**. The "Made with UI Color Palette" link sits inside the iframe, on `app.`, which is not indexed.

## Workstreams

### A. Finish wave 1 and its media (December)

- Six articles are still scheduled: 2026-12-04, 12-08, 12-11, 12-15, 12-18 and 12-22.
- Clips follow the publication dates (new order in [03b-blog-media.md](03b-blog-media.md#suggested-order)):
  1. #13 Penpot, by hand, before 2026-12-15.
  2. #14 before 2026-12-18.
  3. #15 before 2026-12-22.
  4. Then retrofits on live articles: #11, #7, #2 and #4, and #8 by hand.
- Optional: a clip for #1 and #3, the two articles with the most clicks (10 and 8).

### B. Monthly loop and quick wins (Phase 5, from December)

- The loop starts with [reports/2026-11.md](reports/2026-11.md). From now on it runs in the first working week of each month, with a report in `reports/YYYY-MM.md`.
- December actions, one change per page:
  1. **`/glossary/color-scale`** ("color scale": 259 impressions, position 8.8): add a section that answers the neighbouring queries ("color scale light to dark", "color scale meaning"), and a link from article #2.
  2. **`/glossary/oklab`** ("oklab": 172 impressions, position 9.6): answer "what is oklab" and "oklab meaning", and fix the unsourced "switching keeps your scale" claim (Phase 2 follow-up). The "oklab vs oklch" answer waits for article #19.
  3. **`/glossary/semantic-color`** (388 impressions, position 8.9, CTR 0.77%) and **`/compare/ui-color-palette-vs-radix-colors`** (209 impressions, position 9.1, no click): read each page's queries in GSC, then test a title and description aligned with the dominant query.
  4. Check that the glossary terms `apca`, `lch` and `color-scale` get links from the wave 1 articles that use them.
- No title campaign across the glossary: its titles already start with "What Is X?".

### C. Close the measurement gaps (Phase 0, December)

1. Add URL-prefix properties for `https://ui-color-palette.com/` and `https://docs.ui-color-palette.com/`, and export at **query × page** level from now on.
2. Set up Bing Webmaster Tools and IndexNow (see [00-measurement.md](00-measurement.md#implementation-notes)). Bing feeds ChatGPT Search and Copilot.
3. **Run the AI-citation panel for the first time**: the 20 prompts on four engines, in `geo-panel.md`. Append prompts 21–24 (prompts are only ever added):
   - 21. how to embed a color palette in documentation or a blog
   - 22. which design tool should I use to set up light and dark mode variables
   - 23. oklab vs oklch for UI colors
   - 24. readability report for a color palette
4. Add UTM parameters to the install CTAs through one helper (see [00-measurement.md](00-measurement.md#implementation-notes)).
5. Track `CREATE_PALETTE` with `source: 'EMBED'` in Mixpanel once the embed is live. That is the only embed signal, since the embed itself tracks nothing.

### D. Palette embed on the site and off-site

**Prerequisites** (product work, outside this program):
- Merge and deploy `feat/palette-embed`.
- Check the open acceptance criteria of `palette-embed.md`.
- The home hero already points to `/embed/random`.

**SEO guardrail**:
- Every `/embed/*` URL must answer with `noindex`. Every third-party embed makes such a URL discoverable, so without it, thin app pages would be indexed. Phase 1b covers `app.` as a whole; check that it also covers `/embed/*`.

**On the site** (`site-orchestrator`, then `style-guardian` and `seo-reviewer`):
1. **Reference palettes.** Publish and share one palette per cluster (accessibility, color spaces, tokens, dev handoff, AI) and keep their ids in one place in `src/data/` or `src/config/site.ts`.
2. **Blog embed line.** In `src/plugins/blog-markdown.mjs`, a line that holds only an `https://app.ui-color-palette.com/embed/…` URL becomes an iframe figure:
   - lazy-loaded, with a `title` and an initial `?theme=` that follows the site scheme;
   - kept in sync with the scheme toggle through `UICP_SET_THEME`;
   - turned into a plain link in `llms-full.txt`.
   
   Behaviour:
   - The article keeps the palette's values in its HTML, because iframe content is credited to the app, not to the page.
   - With no JS or with reduced motion, the page stays complete.
3. **Capability pages.** Add a live embed where the embed's two controls match the page:
   - `/capabilities/light-dark-themes` (theme switch);
   - `/capabilities/wcag-apca-contrast` (WCAG / APCA toggles).
4. **Launch article** #21 (see [03c-blog-wave-2.md](03c-blog-wave-2.md)).

**Off-site** (decision needed, see below):
- **Snippet v1.1 with an attribution link outside the iframe**, for example:

  ```html
  <iframe src="https://app.ui-color-palette.com/embed/<id>" title="<palette name> color palette" loading="lazy"></iframe>
  <p><a href="https://ui-color-palette.com/">Made with UI Color Palette</a></p>
  ```

  This makes each embed a real backlink and a brand mention. Phase 4 rules apply:
  - a brand anchor only, never keywords;
  - visible, and removable by whoever embeds it;
  - no hidden or keyword-rich widget links (Google link-spam policy).
  
  It is a change to `palette-embed.md`: today the `<iframe>` snippet is out of scope.
- **oEmbed (v2)** would let Notion, WordPress, Medium and Ghost turn a pasted link into the embed. It is a later candidate, not part of this cycle.
- Announce the embed in the Phase 4 channels (communities, newsletters) once it is deployed.

### E. Wave 2 articles (January–February)

- The backlog, ownership and schedule are in [03c-blog-wave-2.md](03c-blog-wave-2.md): eight articles and one optional recap, on Tuesdays and Fridays from 2027-01-05.
- #16–#18 are drafted in December.
- Wave 2b is picked in the January report from the candidates listed there.

### F. Off-site authority (Phase 4, from January)

In this order, tracked in [04-off-site-authority.md](04-off-site-authority.md#tracking):

1. **MCP and Claude registries**: the official MCP registry, Smithery, mcp.so, Glama, PulseMCP and `awesome-mcp-servers`. The Claude cluster has the strongest demand (~950 impressions and 26 clicks a month across site and docs).
2. **Owned listings and `sameAs`**: Figma Community, the Penpot hub, Sketch, Framer, GitHub, LinkedIn, X and Product Hunt, with one description. This addresses the weak brand entity.
3. **AlternativeTo**: list the product as an alternative to Coolors, Adobe Color and Leonardo ("coolors alternative(s)" ranks at 4–8).
4. **Embed launch** in communities and newsletters, once it is deployed.

## Calendar

| Period | Work |
| --- | --- |
| 2026-12-02 → 12-22 | A (wave 1 and clips #13, #14, #15), B (four quick wins), C (properties, Bing, IndexNow, AI panel, UTMs), D prerequisites and guardrail, #16–#18 drafted |
| 2026-12-23 → 2027-01-04 | D on the site (reference palettes, blog embed line, two capability pages) if the embed is deployed; remaining clip retrofits |
| January 2027 | December report (first week), E slots 2027-01-05 → 01-29, F items 1–3, #21 at the first slot after the embed ships |
| February 2027 | January report (first week, picks wave 2b), wave 2b, F item 4, AI panel re-run, end-of-cycle review against the targets |

## Targets (28 days ending late February 2027)

These are first targets, to revise in the January report.

| KPI | November 2026 | Target |
| --- | --- | --- |
| Clicks | 163 | ≥ 400 (the last November week already runs at ~240) |
| Impressions | ~11,300 | ≥ 25,000 |
| Queries in the top 10 with ≥ 50 impressions | 5 | ≥ 12 |
| Glossary CTR | 0.6% | ≥ 1.2% |
| AI-citation panel | never run | run in December and February, with the Claude and MCP prompts compared |
| MCP registries | 0 tracked | official registry and ≥ 3 third-party registries live |
| Site share of clicks | ~90% | ≥ 85% |

## Decisions for the product owner

1. **Wave 2**: keep, drop or reorder the articles in [03c-blog-wave-2.md](03c-blog-wave-2.md).
2. **Embed snippet v1.1** with a brand attribution link outside the iframe. This changes `palette-embed.md`.
3. **Clips for #1 and #3** (the top-traffic articles): yes or no.
4. **2026 recap** (News) on 2027-01-05: yes or no.
5. **#18 compares the four host tools** (Figma, Penpot, Sketch, Framer) under the `/compare` rules. Is it acceptable to compare the platforms the product ships on?

## Acceptance criteria

- [ ] Given November, when the loop runs, then `reports/2026-11.md` exists and `baseline.md` holds its aggregates (done 2026-12-02).
- [ ] Given articles #13, #14 and #15, when they reach their `pubDate`, then each has its clip, or its row stays in [03b](03b-blog-media.md) with a new date.
- [ ] Given the 24 tracked prompts, when the panel is run, then `geo-panel.md` holds one row per prompt × engine before 2027-01-08.
- [ ] Given an install CTA, when it is clicked, then the URL carries UTM parameters.
- [ ] Given any `/embed/*` URL, when it is requested, then the response carries `noindex`.
- [ ] Given an article with an embed line, when it is built, then the iframe is lazy, has a `title`, follows the site scheme, and the palette's values are also in the HTML.
- [ ] Given `llms-full.txt`, when it is built, then an embed line is a plain link.
- [ ] Given January and February, when the loop runs, then `reports/2026-12.md` and `reports/2027-01.md` exist with KPIs against the targets above.
- [ ] Given [04-off-site-authority.md](04-off-site-authority.md#tracking), when a month ends, then every F item has a status and a date.

## Out of scope

- Translations and new locales.
- oEmbed and an `embed.` subdomain (embed v2).
- Paid tools and paid promotion.

## History

| Date | Change |
| ---- | ------ |
| 2026-12-02 | Created from the November report: workstreams A–F, calendar, targets, decisions |
