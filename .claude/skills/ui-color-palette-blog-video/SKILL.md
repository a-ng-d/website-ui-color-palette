---
name: ui-color-palette-blog-video
description: How to make the demo clips of the UI Color Palette blog end to end with Screen Studio's MCP server — script the scenario, record a real Chromium window with the real cursor, edit (trim, speed, zooms, loupe), check frames, export the MP4 into public/videos/ and embed it in the article. Holds the house rules for rhythm, zooms and emphasis. Use whenever a blog clip has to be recorded, re-recorded, edited or exported, or a `TODO(asset): Screen Studio clip` has to be closed.
---

# Blog clips with Screen Studio

A clip is made in one go, without the user: **scenario → recording → edit → check → export →
article**. Screen Studio records and edits through its MCP server (`mcp__screen-studio__*`);
Playwright drives the app; `mousectl` moves the real cursor, so that Screen Studio's auto
zooms and cursor smoothing have real mouse events to follow.

The agent that applies this skill is `blog-videos`. The toolkit is `scripts/capture/`
(see its README for setup, the /pro session and app selectors).

## House style

**Rhythm: fast.** The reader wants to see the result, not wait for it.

- Final clip **15–25 s** (up to 30 s for a multi-step task). One task per clip.
- In the scenario: cursor moves of 0.6–0.8 s, a pause of 0.7–1.5 s after each visible change,
  2 s of calm at the start and at the end (they are cut at the edit, they only give the edit
  some margin).
- At the edit: the whole clip at **speed 1.3** (1.5 when it runs past 25 s). A wait with
  nothing new on screen (AI generation, network) is cut out or played at speed 4–8, keeping
  half a second on each side so the change reads.
- Type text with a 40–60 ms delay per key: readable, not slow.

**Zooms: follow the cursor, insist where it matters.**

- Keep Screen Studio's **auto zooms** (created from the recorded clicks; they follow the
  cursor). Do not remove them; trim them only if one runs over a cut.
- **Emphasis** on a result that has no click on it (a value that changes, a list that
  appears): a manual zoom, `presentation: "screen"`, level 1.8–2.2, on the target point.
- **Loupe** when the content is tiny and the eye must read it (a ratio, a grade, a hex, a
  menu label): `presentation: "loupe"`, level 2.5–3, `loupe.radius01` 0.2, over the 2–4 s
  where the cursor rests on it.
- When the result is a change across the whole preview (a simulation, a mode switch), end the
  auto zoom before it (`zoom_update` `sourceEndMs`) and show it wide: an auto zoom follows the
  cursor, not the change.
- Zooms cannot overlap: place a manual zoom or a loupe after the auto zoom before it ends
  (`zoom_update` its `sourceEndMs` if needed).
- `targetPoint01` is a fraction of the recorded window: x = pageX / window width,
  y = (pageY + title bar ≈ 28 px) / window height (the toolkit window is 1280 × 860).

**Look.** The **UICP** preset (`preset_apply`), light mode, the app in English, no
personal data, the palette named when the title bar would read "Untitled" (unless the clip
creates the palette on screen).

**Truth.** The clip shows only what the article's text says the product does. When the app
differs from the `TODO(asset)` shot list (a label, a missing switch, a gated step), follow
the app and report the difference; never fake a state.

## The pipeline

1. **Scenario** (`scripts/capture/scenario.template.mjs` → a copy in the work folder).
   `setup` builds the starting state (not recorded) and prints `READY`; the recorded part
   waits for the `go` file, prints `MARK <epoch-ms> <label>` at each key step (at least
   `start`, one per step you will zoom on, `end`) and `DONE` at the end. Dry-run the flow
   headless first when it is new (selectors, timings, what the app really shows).
2. **Window id.** Start the scenario in the background, wait for `READY`, then
   `recording_get_state` → `devices.windows[]` → the `Google Chrome for Testing` window whose
   title ends with `UI Color Palette`.
3. **Record.** `recording_start` with `source: {type: "window", windowId}`,
   `cameraDeviceId: null`, `microphoneDeviceId: null`, `systemAudio: null`. Right after it
   returns, take `t0 = Date.now()` (`node -e 'console.log(Date.now())'`): the recording
   clock is `epoch − t0`. If the call is moved to a background task, take
   `t0 = now − elapsedMs` from `recording_get_state` instead; check the alignment with the
   first auto zoom (it starts ~0.8 s after the first click). `touch go`. Wait for `DONE` (or an error in the log), then
   `recording_finish` → `projectPath`.
4. **Name.** `project_rename` → `uicp-blog-<article-slug>-<n>` (n = 1, 2… per article).
5. **Edit.**
   - `preset_apply` UICP.
   - `project_get_contents` → the single slice's `clipId`, the auto zooms.
   - `clip_update`: `sourceStartMs` = mark `start` − 500, `sourceEndMs` = mark `end` + 1500,
     `speed` 1.3.
   - Dead waits: `clip_split` at both ends (playback clock), then `clip_remove` or
     `clip_update` speed 4–8 on the middle slice.
   - `zoom_add` for emphasis and loupes, on the recording clock (from the marks).
6. **Check.** `playback_capture_frame` at 5–6 moments (`outputPath` in the work folder,
   `heightPx` 540), then look at them (a contact sheet: `scripts/capture/sheet.swift`).
   Look for: anything over the window (a Screen Studio alert, a Chrome bubble, a stray
   tooltip), a zoom on the wrong spot, a cut that eats a result, an "Untitled" or wrong label.
   Fix and capture again; if the take itself is wrong, re-record.
7. **Export.** `project_export` with `target: "file"`,
   `outputPath: <repo>/public/videos/<article-slug>-<what>.mp4`, `format: "mp4"`,
   `height: 1080`, `fps: 30` (H.264, quality web-high). Check the size (< 8 MB; ~2 MB for
   25 s). `project_save`.
8. **Article.** Replace the clip's `TODO(asset)` comment with the caption-link line, alone on
   its line: `[What the clip shows, as a sentence](/videos/<article-slug>-<what>.mp4)`.
   Use the file name and caption the TODO gives when it gives them.
9. **Build.** `CONTEXT=deploy-preview npx astro build --force` (scheduled posts are built
   only in that context), then in `dist/blog/<slug>.html`: the `<video … src="/videos/…">`
   and one `VideoObject`.

## Safety and gotchas

- **Never move, rename or trash a project that is open in Screen Studio**: it keeps writing
  to it and pops "Error updating project" over the screen, which the next take records.
  `project_close` first, then move it. Failed takes go to `~/.Trash`, never `rm`.
- `recording_cancel` asks the user to confirm; to drop a bad take, `recording_finish`,
  `project_close`, then trash it.
- Never leave a recording running: on any error after `recording_start`, `recording_finish`
  before anything else.
- Window recording captures the window's area of the screen: a window that comes in front
  (Finder after a `mv`, a notification) is recorded. Bring the app's window to the front right
  after `recording_start`, and never move files in Finder during a take.
- One take at a time, one machine: the user must not touch the mouse during a take.
- Without the Accessibility permission of the host app, `mousectl` silently does nothing
  (`swift -e 'import ApplicationServices; print(AXIsProcessTrusted())'`).
  `app_permissions_get` checks Screen Studio's own permissions.
- Do not use `screencapture`; `playback_capture_frame` shows what the export will show.
- Never write the /pro license key in a file of the repo, a log or a report.
