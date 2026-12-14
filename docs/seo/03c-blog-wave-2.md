# Phase 3 ter — Blog wave 2

- **Status**: Draft (proposed 2026-12-02, topics and order awaiting product-owner go)
- **Package(s) concerned**: `website-ui-color-palette` (`src/content/blog/`)
- **Related spec**: [03-blog-clusters.md](03-blog-clusters.md) (model, rules, implementation), [06-next-cycle.md](06-next-cycle.md), [reports/2026-11.md](reports/2026-11.md), skill `ui-color-palette-blog-writing`

## Problem

Wave 1 (articles #1–15) ends on 2026-12-22, and nothing is scheduled after it. The first month of data shows that it works: the blog brings 31 clicks in 28 days, and the capability pillars it links to bring 44. The data also shows demand that no article serves yet:
- color harmony;
- light and dark themes;
- OKLab vs OKLCH;
- protan vs deutan;
- conversational queries that compare design tools, where the site already ranks in positions 1–8.

The palette embed also needs a launch article once it ships.

## Backlog

Numbering continues from wave 1. Evidence is GSC over 28 days to 2026-11-29, given as impressions and position.

| # | Working title | Type | Primary query | Pillar | Sources |
|---|---|---|---|---|---|
| 16 | Color harmony rules for UI palettes | Guide | color harmony rules | `/capabilities/color-wheel-harmony` | `color-wheel.md` |
| 17 | Light and dark themes from one palette | Guide | light and dark mode color palette | `/capabilities/light-dark-themes` | `themes.md` |
| 18 | Light and dark mode variables in Figma, Penpot, Sketch and Framer | Guide (comparison) | design tool for light and dark mode variables | `/capabilities/light-dark-themes` | `03-platform-bridges/{figma,penpot,sketch,framer}.md`, each vendor's official docs |
| 19 | OKLab vs OKLCH: one space, two ways to read it | Guide | oklab vs oklch | `/capabilities/oklch-lch-color-spaces` | `settings.md`, docs `what-is-the-lch-model.md`, CSS Color 4 |
| 20 | Protanopia vs deuteranopia: what each one breaks in a UI | Problem → solution | protanopia vs deuteranopia | `/capabilities/color-blindness-simulation` | `themes.md`, an authoritative medical source |
| 21 | Embed a live color palette in your docs or blog | Feature spotlight | embed color palette | none at first (see below) | `palette-embed.md`, `sharing-links.md` |
| 22 | Review a palette's readability in Claude | Feature spotlight | color palette readability report | `/claude` | `palette-report.md`, `03-platform-bridges/claude.md` |
| 23 | Coolors alternatives for UI design systems | Guide (comparison) | coolors alternatives | none (links to the `/compare` pages) | `src/data/compare-pages.ts`, re-verified |
| N | 2026 recap (optional, mirrors the 2025 recap) | News | — | none | release notes 28–32, `palette-embed.md`, `palette-report.md` |

Spec paths without a folder are in `../specs-ui-color-palette/02-features/`.

### Why each one, and what it owns

- **#16 Color harmony**:
  - Why: "color harmony" (45, 46.2), "colour harmony" (29, 36.7), "color harmonies" (12, 49.9), "color harmony generator" (3, 8.3). `/glossary/color-harmony` has 277 impressions at 27.7 with no click, and the pillar is at 17.5. This is the only cluster with demand and no article.
  - Ownership: the glossary owns "what is color harmony" and the capability page owns the tool. The article owns how to apply the rules to a UI palette: brand vs accent, neutrals, contrast between roles.
  - Caution: the product has five rules (Analogous, Complementary, Compound, Triadic, Tetradic). Other named schemes may appear as theory, never as product features.
- **#17 Light and dark themes**:
  - Why: the pillar is the best capability page (10 clicks, CTR 4.1%). Queries: "dark mode ui color palette" (6, 15.2), "light and dark mode color palette" (3, 11.7), "dark theme ui color palette" (3, 13.3).
  - Ownership: the article owns the method (one palette, two themes, what changes between them). The capability page owns the tool.
- **#18 Design tools compared**:
  - Why: these are conversational queries in five languages ("comparez les principaux outils de design d'interface pour mettre en place des variables pour le mode clair et sombre", the same in ES, PT, JA and KO, "which design platforms have native design token support?"), and the site already ranks in positions 1–8.5. They look like the follow-up searches that AI answer engines run, which cite sourced comparison tables. This is the strongest GEO target of the wave.
  - Rules: those of the `/compare` pages. Facts come from primary sources only and carry a "verified" date, with no superiority claims. Each tool's native variables come from its vendor docs, and what UI Color Palette adds comes from the bridge specs. It links to the four platform pages.
- **#19 OKLab vs OKLCH**:
  - Why: "oklch vs oklab" (6, 8.3), "oklab vs oklch" (5, 22), "cielab vs oklab" (1, 44). `/glossary/oklab` has the most impressions of any term (732).
  - Ownership: `/glossary/oklab` and `/glossary/oklch` keep the definitions and give a one-line answer with a link to the article. #6 (LCH vs OKLCH) keeps the design-system decision.
  - Before drafting: settle the unsourced "switching keeps your scale" claim on both terms (Phase 2 follow-up).
- **#20 Protan vs deutan**:
  - Why: "protanopia vs deuteranopia" (6, 40), "protan vs deutan" (2, 26), "difference between protanopia and deuteranopia" (1, 10), "protan vs deutan color blindness" (1, 6). `/glossary/color-blindness-types` has 763 impressions at 28.
  - Ownership: the glossary keeps the types and #4 keeps the checklist. The article owns the comparison in UI terms: which color pairs collapse, which states (error, success, links, charts) fail, and how to test with the simulation. Medical facts are cited from an authoritative source.
- **#21 Embed**:
  - Condition: it is published only once the embed is merged and deployed and every acceptance criterion of `palette-embed.md` is checked. It describes v1 only. The `<iframe>` snippet, auto-height and oEmbed are not presented as shipped.
  - The page itself embeds a live palette.
  - Pillar: none at first. A Lot A page about sharing and embedding palettes is a candidate for the January report.
- **#22 Readability report**:
  - Why: the Claude cluster has the strongest demand. Site `/claude` and docs `/claude` together get ~950 impressions and 26 clicks, and "claude color palette" (46, 7.3) gets no click.
  - Ownership: the report flow (ask, render, share). It is distinct from the AI overview post (`3-ways-…`) and from #14 (generation).
- **#23 Coolors alternatives**:
  - Condition: first read in GSC which URL ranks for "coolors alternative" (4, 8.5). If it is `/compare/ui-color-palette-vs-coolors`, enrich that page instead and drop the article (Phase 5 rule on cannibalization).
  - Facts: competitor facts are re-verified before drafting (the last check was 2026-11-03).
- **N 2026 recap**: optional. The 2025 recap went out on 2026-01-06, and its counterpart would take the 2027-01-05 slot. Its claims come from release notes 28–32 and the shipped specs, never from drafts.

### Candidates for the January report (wave 2b)

- **Design tokens explained**: "what is a design token" (4, 89), "design tokens" (2, 38), "w3c design tokens format", "terrazzo vs style dictionary" (1, 8). Wait for #9 (DTCG, published 2026-12-04) to rank first, because the glossary already owns the definition.
- **CIELAB vs OKLab**, if #19 does not absorb it.
- **MUI palette from a design system**: "material ui palette" (7, 26.6), "material ui colors", "mui colors". Check overlap with #10 first.
- **Documenting a palette for developers**, and **publishing and syncing palettes across tools** (left over from the wave 1 candidates).
- A Lot A page for sharing and embedding palettes (Phase 2), the pillar of #21.

### Not targeted

"types of color blindness" and its variants (medical intent, positions 40–95), CIELAB measurement queries (industrial), and Claude brand colors and terminal themes. See [reports/2026-11.md](reports/2026-11.md).

## Schedule

Same cadence as wave 1: Tuesday and Friday, through scheduled `pubDate`.

| Slot | Article |
| --- | --- |
| 2027-01-05 | N (2026 recap), if kept; otherwise #16 |
| 2027-01-08 | #16 |
| 2027-01-12 | #17 |
| 2027-01-15 | #18 |
| 2027-01-19 | #19 |
| 2027-01-22 | #20 |
| 2027-01-26 | #22 |
| 2027-01-29 | #23, or its replacement if dropped |
| First slot after the embed is deployed | #21, which moves the others back by one slot |

Drafting starts in December, so that #16–#18 are reviewed before 2026-12-22.

## Rules (in addition to [03-blog-clusters.md](03-blog-clusters.md#rules-in-addition-to-skill-5))

- **Media ships with the article.** Clips and captures are made while drafting, so that no new `TODO(asset)` reaches a `pubDate`. Wave 1 left eight of them for [03b](03b-blog-media.md). An article may ship without a clip by design, but not with a pending one.
- **Live palettes.** Once the blog embed line exists (see [06-next-cycle.md](06-next-cycle.md), workstream D), an article that shows a palette embeds its cluster's reference palette. The palette values stay in the HTML, because content inside an iframe belongs to the app, not to the article.
- **Glossary link-back.** When an article ships, its glossary neighbours point to it with one line, the same way as the pillar FAQ `article` link.
- **Comparison articles** (#18, #23) follow the `/compare` rules: primary sources, a dated verification, no unsourced superiority claim, and a quarterly re-check (Phase 5).

## Acceptance criteria

- [ ] Given the backlog, when the product owner reviews it, then each article is kept, dropped or replaced, and the order is set.
- [ ] Given a wave 2 article, when it reaches its `pubDate`, then it holds no `TODO(asset)` comment.
- [ ] Given #18 or #23, when `fact-checker` runs, then every competitor or vendor claim has a dated primary source.
- [ ] Given #19, when it is published, then `/glossary/oklab` and `/glossary/oklch` link to it, and neither repeats its comparison.
- [ ] Given #21, when it is published, then every acceptance criterion of `palette-embed.md` is checked, and the article describes v1 only.
- [ ] Given #23, when GSC shows `/compare/ui-color-palette-vs-coolors` ranking for "coolors alternative", then the article is dropped and that page is enriched.
- [ ] Wave 1 criteria apply to every wave 2 article (SEO review, fact-check, pillar links, `/blog`, RSS, sitemap, `llms.txt`).

## Out of scope

- Translations.
- Guest posts (see [04-off-site-authority.md](04-off-site-authority.md)).

## Progress

| # | Slug | Status | Open before merge |
|---|---|---|---|
| 16 | `color-harmony-rules-for-ui-palettes` (pubDate 2027-01-08) | Done 2026-12-05: SEO review and fact-check applied; cover and `same-hsl-lightness` diagram in Figma (UICP Log → Blog, x 28800); clip `public/videos/color-harmony-rules-for-ui-palettes-color-wheel.mp4`, 23 s (base `#2F6FDC`: the base hex field did not apply typed values, fixed in the plugin) | On or after 2027-01-08: add to `glossary.ts` (`color-harmony`, a third `why` line linking the post) and to the pillar FAQ item "Do harmony colors pass WCAG contrast?" (`article: { lead: 'Full guide', post: 'color-harmony-rules-for-ui-palettes' }`) |
| 17 | `light-and-dark-mode-color-palette` (pubDate 2027-01-12) | Done 2026-12-05: SEO review and fact-check applied; cover and `reversed-scale-pairs` diagram in Figma (UICP Log → Blog, x 30600); shades from the engine (MCP `get_palette`), confirmed in the app; clip `public/videos/light-and-dark-mode-color-palette-reverse.mp4`, 22 s | On or after 2027-01-12: pillar FAQ item "Can light and dark mode use different shades?" gets `article: { lead: 'The method, with measured contrast', post: 'light-and-dark-mode-color-palette' }` |
| 18 | `light-and-dark-mode-variables-figma-penpot-sketch-framer` (pubDate 2027-01-15) | Drafted 2026-12-05; vendor facts verified 2026-12-05 (Figma help, Penpot help, Sketch docs and 2026.4 changelog, Framer Academy and Plugin API); cover and `one-token-four-tools` diagram in Figma (x 32400); no clip by design | Done 2026-12-05 (SEO review and fact-check applied). Before the pubDate: re-check the vendor facts (6 weeks old by then). On or after 2027-01-15: link it from the pillar `/capabilities/light-dark-themes` (FAQ "How many light and dark modes can a Figma color palette have?") |
| 19 | `oklab-vs-oklch` (pubDate 2027-01-19) | Drafted 2026-12-14; SEO review and fact-check applied (CIELAB section added; export bullets corrected: the export color space does not follow the palette's); shades identical in OKLCH and OKLAB in two `get_palette` runs (Tailwind `#2563EB`, CUSTOM_100_1000 `#16A34A`), 2026-12-14; no clip by design. "Switching keeps your scale" settled: docs `master-a-color-palette.md:128` + domain model (`colorSpace` in Base, `scale` in Theme); shades are recomputed. Found: MCP `generate_code` with `OKLAB` writes `undefined` (CSS) and no `$value` (DTCG), while docs `mcp/tools/palette.md` list it ; cover and diagrams `one-space-two-readings`, `blue-to-red-midpoint` in Figma (UICP Log → Blog, x 34200), gradient stops computed in OKLab and OKLCH | Before the pubDate: re-run `get_palette` in OKLCH and OKLAB if the engine changed. On or after 2027-01-19: glossary `oklab` and `oklch` link-back, and their "keeps your scale" line becomes "recomputes the shades and keeps your scale and your source colors"; pillar FAQ link |
| 20 | `protanopia-vs-deuteranopia` (pubDate 2027-01-22) | Drafted 2026-12-14; SEO review and fact-check applied; simulated values from Machado et al. 2009 (severity 1.0), recomputed independently. Found: the engine simulates with fixed gamma-RGB matrices (`engine-ui-color-palette/src/modules/color/color.ts`), which turn greens gray-blue (protanopia) or purple (deuteranopia): `#16A34A` at L 50 gives `#535460` and `#4B4065` ; cover and `pairs-under-protan-and-deutan` diagram in Figma (UICP Log → Blog, x 36000); ships without a clip | Clip (switch from Protanopia to Deuteranopia) once the engine fix ships in 5.4.0 (Notion ticket "Simulation daltonisme : passer au modèle Machado 2009"); then the app's colors match the article's table. On or after 2027-01-22: link-back from `/glossary/color-blindness-types` and from `designing-for-color-blindness-ui-checklist` |

## History

| Date | Change |
| ---- | ------ |
| 2026-12-02 | Created from the November report: eight articles and one optional recap, schedule from 2027-01-05 |
| 2026-12-05 | Drafting started with #16: article, cover and diagram (Figma), clip and reviews in progress |
| 2026-12-14 | #19 and #20 drafted and reviewed; two product findings logged (MCP `generate_code` with `OKLAB`, the engine's vision simulation model) |
