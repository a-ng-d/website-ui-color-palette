# Phase 3 bis — Blog media (clips and last captures)

- **Status**: Accepted (deferred on 2026-11-04; resumed on 2026-12-02 in [06-next-cycle.md](06-next-cycle.md), workstream A)
- **Package(s) concerned**: `website-ui-color-palette` (`src/content/blog/`, `public/videos/`, `.claude/agents/`, `scripts/capture/`)
- **Related spec**: [03-blog-clusters.md](03-blog-clusters.md), skills `ui-color-palette-blog-writing` and `ui-color-palette-blog-video`

## Problem

The 15 articles of wave 1 are written, reviewed and scheduled until 2026-12-22, with their covers, diagrams and most screenshots. What is still open are **Screen Studio clips** and two captures that cannot be taken in the web app. Every open item is a `<!-- TODO(asset): … -->` comment in the article, which is stripped from the page and from `llms-full.txt`, so nothing is broken: the articles stand without them.

Three clips are done and hosted in `public/videos/`: `lch-vs-oklch-for-design-systems` (by hand, 2026-11-04), then `ai-color-palette-generator-from-a-prompt` and `color-palette-from-image` (2026-12-05, the first ones recorded, edited and exported by an agent through Screen Studio's MCP).

## Remaining items

| Article | Item | Web app? | Notes |
| --- | --- | --- | --- |
| ~~`how-to-build-an-accessible-color-scale` (#2)~~ | Done 2026-12-05: `public/videos/accessible-color-scale-contrast-targets.mp4`, 13 s | Yes (/pro, HSLuv) | Recorded in **HSLuv**: there a typed target is met (5.5 on stop 600 → 5.55:1 and 3.78:1, the article's table); in OKLCH it is not (5.5 → 8.15:1) |
| ~~`designing-for-color-blindness-ui-checklist` (#4)~~ | Done 2026-12-05: `public/videos/designing-for-color-blindness-vision-simulation.mp4`, 24 s | Yes (/pro) | Web app, not the plugin; a `Light` mode is made in the setup to compare; wide shot (no zoom) on the simulated shades |
| ~~`perceptual-lightness-explained` (#7)~~ | Done 2026-12-05: `public/videos/perceptual-lightness-explained-stop-50.mp4`, 12 s | Yes | Stop 40 set to 50; gray 4.48:1, blue 4.47, yellow 4.46 in LCH, as the article says; loupe on the grade |
| ~~`tailwind-v4-oklch-palette-from-figma` (#11)~~ | Done 2026-12-05: `public/videos/tailwind-v4-oklch-palette-from-figma-export.mp4`, 18 s | Yes | The file is **OKLCH by default** now (spec `export.md`, 2026-11-05): the article's "values are hex" lines are stale, see below |
| ~~`ai-color-palette-generator-from-a-prompt` (#14)~~ | Done 2026-12-05: `public/videos/ai-color-palette-generator-presets.mp4`, 25 s | Yes | Web app, not the plugin; the ~25 s generation is cut at the edit |
| ~~`color-palette-from-image` (#15)~~ | Done 2026-12-05: `public/videos/color-palette-from-image.mp4`, 23 s | Yes | The PNG is opened with *click to browse* (a real file drag cannot be scripted); loupe on the AA grade |
| `sync-a-color-palette-to-penpot-design-tokens` (#13) | Clip, 10–15 s in Penpot | No | **Not planned** (product owner, 2026-12-05): the article stands without it; the `TODO(asset)` stays as the shot list |
| `primitive-vs-semantic-color-tokens` (#8) | Still, Claude desktop, `/ui-color-palette:build-color-system` | No | **Not planned** (product owner, 2026-12-05) |

Not planned unless the product owner asks: clips for #1, #3 and #5, which have no `TODO(asset)` left in their files.

## Method

- **Screenshots** (when a new one is needed): agent `blog-screenshots`.
- **Clips**: agent `blog-videos`, on the skill `ui-color-palette-blog-video`. A real Chromium window and the real cursor, driven by `scripts/capture/`; Screen Studio records, edits and exports through its MCP server (`mcp__screen-studio__*`). The agent takes over the screen and the mouse for about a minute per clip.
- **House style**: fast rhythm (15–25 s, speed 1.3 at the edit, waits cut), Screen Studio's auto zooms that follow the cursor, a manual zoom to insist on a result, a loupe on tiny content (ratio, grade, hex); UICP preset; project named `uicp-blog-<article-slug>-<n>`.
- **From the take to the article**, without the user: trim, speed, zooms, check frames (`playback_capture_frame`), `project_export` to `public/videos/<slug>-<what>.mp4` (H.264, 1080p, 30 fps, ~2 MB), caption-link line in place of the `TODO(asset)` comment, build. `fetch-share.mjs` stays as a fallback for a clip edited by hand.

## Prerequisites

- Screen Studio 4.2+ with its MCP server declared in Claude Code (`screen-studio`, `http://127.0.0.1:38240/mcp`); reload Claude Code after adding it or after changing an agent (both are read at startup).
- Accessibility permission granted to the host app, the machine left alone during each clip.
- The /pro test session is kept in `~/.config/uicp-capture/session.json` (outside the repo, mode 600; activated 2026-12-04).
- Rewrite each clip's `TODO(asset)` from the app (labels, no preset hover, no view switch), once the app's own gating gaps are settled.

## Suggested order

By publication date first, so that the December articles ship with their clip:

| Order | Article | Deadline |
| --- | --- | --- |
| ~~1~~ | ~~#13 Penpot, by hand~~ | not planned |
| ~~2~~ | ~~#14 AI from a prompt~~ | done 2026-12-05 |
| ~~3~~ | ~~#15 Image~~ | done 2026-12-05 |
| ~~4~~ | ~~#11, #7, #2, #4~~ | done 2026-12-05 |
| ~~5~~ | ~~#8 Claude desktop, by hand~~ | not planned |
| Optional | #1 and #3, the two top-traffic articles (10 and 8 clicks in November) | product-owner decision |

Wave 2 does not add to this list: its media ships with each article (see [03c-blog-wave-2.md](03c-blog-wave-2.md)).

## Acceptance criteria

- [ ] Given a clip, when it is embedded, then the article holds a caption-link line to a file of `public/videos/` under 8 MB, and the page emits a `VideoObject`.
- [ ] Given a clip, when it is recorded, then it shows only what the article's text says the product does.
- [ ] Given an article, when the build runs, then no `TODO(asset)` comment is left in it, or the item is listed in the table above.

## Out of scope

- Publishing clips outside the site (share links, YouTube).
- Penpot and Claude desktop captures by an agent.
- New articles.

## See also

- [03-blog-clusters.md](03-blog-clusters.md)
- `scripts/capture/README.md`
- `.claude/agents/blog-screenshots.md`, `.claude/agents/blog-videos.md`
- `.claude/skills/ui-color-palette-blog-video/SKILL.md`

## History

| Date | Change |
| ---- | ------ |
| 2026-11-04 | Created: capture agents and toolkit written, one clip done (`lch-vs-oklch-for-design-systems`), the rest deferred |
| 2026-12-02 | Resumed: order set by publication date, optional clips for #1 and #3 put to the product owner |
| 2026-12-05 | Screen Studio's MCP validated for recording, editing and export: `blog-videos` now makes a clip end to end (skill `ui-color-palette-blog-video` replaces `screenstudio-macos-automation`); #14 and #15 done |
| 2026-12-05 | #11, #7 and #4 done by the same pipeline; #2 done in HSLuv (a typed contrast target is met there, not in OKLCH); #11 found the article's "hex" claims stale (Tailwind v4 export is OKLCH by default) |
| 2026-12-05 | Clips found stale copy, fixed: Tailwind v4 file is OKLCH by default (article #11, capability page); no Lightness/Contrast ratio view switch, and a typed target is met in HSLuv only (6 articles, capability pages). #13 Penpot and #8 Claude desktop dropped by the product owner |
