# Phase 3 — Blog topic clusters

- **Status**: Done (wave 1 shipped; remaining `TODO(asset)` captures tracked in the table below)
- **Package(s) concerned**: `website-ui-color-palette` (`src/content/blog/`)
- **Related spec**: [02-capability-pages.md](02-capability-pages.md), skill `ui-color-palette-blog-writing`

## Problem

The blog has 2 posts: one about AI/MCP and one news recap. Neither targets a how-to or comparison query. Designers and developers search for guidance on accessible palettes, color spaces, tokens and handoff, and those are exactly the topics the product's expertise covers. Without articles, the capability pages have no supporting content and no topical authority.

## Model

There are 5 topic clusters. Each cluster has a **pillar**, which is a Lot A capability page, and 3–4 articles. Articles link to their pillar and to each other. The pillar links back to every article in its cluster.

Cadence: **2 articles per week for 12 weeks** (~24 articles), with a first wave of 15 listed below. Phase 0 GSC data re-orders the backlog and adds the rest.

## Backlog (wave 1)

| # | Working title | Type | Primary query | Pillar | Sources |
|---|---|---|---|---|---|
| **Accessibility** | | | | `wcag-apca-contrast` | |
| 1 | APCA vs WCAG 2: what changes for UI colors | Guide | apca vs wcag | wcag-apca-contrast | `preview.md`, public WCAG/APCA references |
| 2 | How to build an accessible color scale, step by step | Guide | accessible color scale | wcag-apca-contrast | `scale.md`, docs `create-a-color-palette.md` |
| 3 | Contrast targets for text, buttons and borders | Problem → solution | contrast ratio for buttons | wcag-apca-contrast | `preview.md` |
| 4 | Designing for color blindness: a UI palette checklist | Guide | designing for color blindness | color-blindness-simulation | `themes.md` |
| **Color spaces** | | | | `oklch-lch-color-spaces` | |
| 5 | Why OKLCH beats HSL for UI palettes | Problem → solution | oklch vs hsl | oklch-lch-color-spaces | docs `what-is-the-lch-model.md` |
| 6 | LCH vs OKLCH: which one for your design system? | Guide | lch vs oklch | oklch-lch-color-spaces | `settings.md`, docs glossary |
| 7 | Perceptual lightness explained for designers | Guide | perceptual lightness | oklch-lch-color-spaces | docs `what-is-the-lch-model.md` |
| **Design tokens** | | | | `export-design-tokens` / `semantic-color-system` | |
| 8 | Primitive vs semantic color tokens: how to structure them | Guide | semantic color tokens | semantic-color-system | `color-system.md` (no Structure UI) |
| 9 | Export colors to DTCG and Style Dictionary | Guide | dtcg color tokens | export-design-tokens | `export.md` |
| 10 | Material 3, Tailwind and Spectrum color scales compared | Guide | material 3 vs tailwind colors | design-system-presets | `scale.md` presets |
| **Dev handoff** | | | | `tailwind-color-palette` / `swiftui-compose-colors` | |
| 11 | Generate a Tailwind v4 OKLCH palette from Figma | Guide | tailwind v4 oklch palette | tailwind-color-palette | `export.md` |
| 12 | From design palette to SwiftUI and Jetpack Compose colors | Guide | swiftui color palette | swiftui-compose-colors | `export.md` |
| 13 | Sync a color palette to Penpot native tokens | Feature spotlight | penpot design tokens | /penpot | docs `penpot/guides/*` |
| **AI** | | | | `ai-color-palette-generator` / `mcp-color-palette` | |
| 14 | Generate a UI palette from a prompt (12 presets explained) | Feature spotlight | ai color palette generator | ai-color-palette-generator | `ai-generation.md` |
| 15 | Turn an image or moodboard into a UI palette | Guide | color palette from image | image-to-color-palette | `image-extraction.md` |

Pillar FAQs give the short answer (2–3 sentences) to the comparison queries; the cluster article gives the long one. When an article ships, its pillar FAQ answer links to it ("Full comparison: …") and the pillar's related cards list it. For the color-blindness cluster: the capability page owns the tool query, `/glossary/color-blindness-types` owns the definitions (incl. "achromatomaly"), and article 4 owns "how to design for color blindness" (rules, patterns, testing) and links to both. For the contrast cluster: `/capabilities/wcag-apca-contrast` owns the tool and "accessible color palette", `/glossary/wcag-contrast-ratio` owns the thresholds and "4.5:1", `/glossary/apca` owns the Lc levels, article 1 owns "apca vs wcag" (long answer), and article 3 owns "contrast ratio for buttons": it links to the glossary for the values instead of restating the thresholds table, and button or state guidance (hover, disabled, borders) stays in the article. For the color-spaces cluster: article 6 takes the design-system decision angle (token pipeline, CSS support), not the definition already on `/glossary/lch` and `/glossary/oklch`.

Candidates for wave 2:
- color harmony rules for UI
- light and dark themes from one palette
- auditing a palette's contrast with Claude via MCP, from an angle different from the existing AI post
- documenting a palette for developers
- publishing and syncing palettes across tools
- release-note "News" posts from `../docs-ui-color-palette/figma/others/release-notes/`

## Existing posts — refresh

- `3-ways-ai-now-builds-audits-and-deploys-your-color-systems`: link it to the `mcp-color-palette` pillar once that page exists. It already has a FAQ and internal links from Phase 1.
- `goodbye-2025-plugin-and-welcome-to-2026-app`: keep the slug and link it to the platform pages and `/download`.

## Rules (in addition to skill §5)

- **Answer first.** The first 2 sentences answer the title query directly.
- Write **H2s as real questions** where natural, taken from GSC queries and People Also Ask.
- **Cite numbers precisely and with a source**: WCAG ratios (4.5:1, 3:1), APCA Lc thresholds (with a source link), product counts (formats, presets, vision modes) from the specs.
- At least **one table or comparison** per Guide article, because AI engines extract tables well.
- **FAQ of 3–5 questions**, `pubDate`, `category`, 3–5 lowercase tags, **2–4 internal links** (pillar plus 1–2 siblings), and an outbound link to an authoritative source when external facts are cited (W3C, APCA, Tailwind docs).
- **Each article has a distinct primary query.** If two drafts would target the same query, merge them.
- Never present a draft feature as shipped. Never mention credits or prices.
- Media follows the skill conventions (Screen Studio videos, descriptive alt text).
- Bump `updatedDate` only when facts change.

## Acceptance criteria

- [ ] Given a new article, when `seo-reviewer` runs, then it reports no blocking issue on intent, metadata lengths, answer-first lead, FAQ or internal links.
- [ ] Given a new article, when `fact-checker` runs, then every product claim has a spec or doc source.
- [ ] Given a published article, when built, then it links to its pillar and its pillar links back to it.
- [ ] Given a published article, when built, then it appears in `/blog`, `rss.xml`, the sitemap (with `lastmod`), `llms.txt` and `llms-full.txt`.
- [ ] Given two articles, when their primary queries are compared, then none are identical.

## Out of scope

- Guest posts on other sites (see [04-off-site-authority.md](04-off-site-authority.md)).
- Translations.

## Implementation notes

- Every article goes through `blog-writer`, then `seo-reviewer` and `fact-checker`, then a revision.
- **Pillar field.** Each article sets `pillar:` in its front-matter to the path of its pillar page (`/capabilities/<slug>` or a platform page such as `/penpot`). The schema is in `src/content.config.ts`. `getPosts()` in `src/data/blog.ts` fails the build on an unknown pillar path.
- **Pillar → article links** are automatic. `pillarArticles(path)` in `src/data/blog.ts` puts the cluster's articles, newest first, ahead of the curated related cards on capability pages (`CapabilityPageView.astro`) and platform pages (`PlatformPageView.astro`).
- **Pillar FAQ link.** Set `article: { lead: 'Full comparison', post: '<post id>' }` on the pillar FAQ item in `src/data/capability-pages.ts`. `withArticleLinks()` in `src/data/blog.ts` appends "<lead>: <article title>." to the answer (page, FAQPage JSON-LD, `llms-full.txt`) only once the article is published.
- **Scheduled publishing.** An article with a future `pubDate` is built in `npm run dev` and in Netlify deploy previews and branch deploys, so it can be reviewed, and left out of production builds until its date (`isLive` in `src/data/blog.ts`). `netlify/functions/publish-scheduled.mjs` triggers a production rebuild every day at 06:00 UTC through a build hook (`BUILD_HOOK_URL`). An article may link only to articles published on or before its own `pubDate`.
- **Progress** is tracked in the table below.

## Progress

| # | Slug | Status | Open before merge |
|---|---|---|---|
| 1 | `apca-vs-wcag-2-what-changes-for-ui-colors` | Reviewed (SEO + facts), revised; cover done | None required (clip optional, see [phase 3 bis](03b-blog-media.md)) |
| 5 | `oklch-vs-hsl-for-ui-palettes` | Reviewed (SEO + facts), revised; cover done | None required (clip optional, see [phase 3 bis](03b-blog-media.md)) |
| 3 | `contrast-ratio-for-buttons-borders-and-text` | Reviewed (SEO + facts), revised; cover done | None required (clip optional, see [phase 3 bis](03b-blog-media.md)) |
| 6 | `lch-vs-oklch-for-design-systems` | Reviewed (SEO + facts), revised; cover, 2 screenshots and clip done | None |
| 2 | `how-to-build-an-accessible-color-scale` (pubDate 2026-11-17) | Reviewed (SEO + facts), revised; cover and 2 screenshots done | Screen Studio clip → [phase 3 bis](03b-blog-media.md) |
| 4 | `designing-for-color-blindness-ui-checklist` (pubDate 2026-11-20) | Reviewed (SEO + facts), revised; cover and diagram done | Screen Studio clip → [phase 3 bis](03b-blog-media.md) |
| 8 | `primitive-vs-semantic-color-tokens` (pubDate 2026-11-24) | Reviewed (SEO + facts), revised; cover and diagram done | Claude desktop capture, by hand → [phase 3 bis](03b-blog-media.md) |
| 11 | `tailwind-v4-oklch-palette-from-figma` (pubDate 2026-11-27) | Reviewed (SEO + facts), revised; cover and export screenshot done | Screen Studio clip → [phase 3 bis](03b-blog-media.md) |
| 7 | `perceptual-lightness-explained` (pubDate 2026-12-01) | Reviewed (SEO + facts), revised; cover and diagram done | Screen Studio clip → [phase 3 bis](03b-blog-media.md) |
| 9 | `export-colors-to-dtcg-and-style-dictionary` (pubDate 2026-12-04) | Reviewed (SEO + facts), revised; cover, diagram and screenshot done | None |
| 10 | `material-3-vs-tailwind-vs-spectrum-color-scales` (pubDate 2026-12-08) | Reviewed (SEO + facts), revised; cover, diagram and screenshot done | None |
| 12 | `swiftui-and-jetpack-compose-color-palette` (pubDate 2026-12-11) | Reviewed (SEO + facts), revised; cover, diagram and screenshot done | None |
| 13 | `sync-a-color-palette-to-penpot-design-tokens` (pubDate 2026-12-15) | Reviewed (SEO + facts), revised; cover and diagram done | Penpot clip, by hand → [phase 3 bis](03b-blog-media.md) |
| 14 | `ai-color-palette-generator-from-a-prompt` (pubDate 2026-12-18) | Reviewed (SEO + facts), revised; cover and diagram done; clip done (2026-12-05) | — |
| 15 | `color-palette-from-image` (pubDate 2026-12-22) | Reviewed (SEO + facts), revised; cover, diagram, screenshot and clip done (2026-12-05) | — |

## See also

- [02-capability-pages.md](02-capability-pages.md)
- `.claude/skills/ui-color-palette-blog-writing/SKILL.md`

## History

| Date | Change |
| ---- | ------ |
| 2026-10-26 | Created |
| 2026-11-03 | Implementation started: `pillar` front-matter field, automatic pillar → article cards, articles 1 and 5 drafted |
| 2026-11-03 | Articles 3 and 6 drafted (pubDate 2026-11-10), pillar FAQ links added |
| 2026-11-03 | Scheduled publishing (future `pubDate` hidden in production, daily rebuild) and conditional pillar FAQ links |
| 2026-11-03 | Articles 2 and 4 drafted and reviewed; the AI post gets `/claude` as its pillar |
| 2026-11-03 | Articles 8 and 11 drafted and reviewed |
| 2026-11-04 | Wave 1 complete: articles 7, 9, 10, 12, 13, 14 and 15 drafted, reviewed and scheduled through 2026-12-22; platform-page FAQs support `article` links |
| 2026-11-04 | Phase 3 marked done; home "Latest posts" section is a single-row modular grid (title fixed at 1/4, up to 3 posts sharing the remaining 3/4) |
| 2026-11-04 | Remaining media (clips, Penpot and Claude desktop captures) moved to [phase 3 bis](03b-blog-media.md); screenshots of the web app done; first clip embedded |

## Internal links to add when an article goes live

From the SEO review of 2026-12-05: these articles get no link from another post. A live article must not link to a scheduled one (production leaves it out until its date, so the link would be a 404), so each link is added on or after the target's `pubDate`.

| On or after | Target | Add a link from |
| --- | --- | --- |
| 2026-12-11 | `swiftui-and-jetpack-compose-color-palette` | `export-colors-to-dtcg-and-style-dictionary` (Next steps), `primitive-vs-semantic-color-tokens` (Next steps) |
| 2026-12-15 | `sync-a-color-palette-to-penpot-design-tokens` | `export-colors-to-dtcg-and-style-dictionary` (Next steps), `primitive-vs-semantic-color-tokens` (Next steps) |
| 2026-12-18 | `ai-color-palette-generator-from-a-prompt` | `3-ways-ai-now-builds-audits-and-deploys-your-color-systems` (next to the AI generator link, line 83) |
| 2026-12-22 | `color-palette-from-image` | `ai-color-palette-generator-from-a-prompt` (Try it), `3-ways-ai-now-builds-audits-and-deploys-your-color-systems` |

Done on 2026-12-05: `perceptual-lightness-explained` ← `oklch-vs-hsl-for-ui-palettes`, `lch-vs-oklch-for-design-systems`; `3-ways-ai-now-builds-audits-and-deploys-your-color-systems` ← `goodbye-2025-plugin-and-welcome-to-2026-app`.
