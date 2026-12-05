# Capture toolkit

Helpers used by the `blog-screenshots` and `blog-videos` agents to capture the
UI Color Palette web app (https://app.ui-color-palette.com) for blog articles.

| File | Role |
| --- | --- |
| `app.mjs` | Playwright helpers: dismiss dialogs, new palette, source colors, presets, color space, contrast knobs, export, code preview |
| `win.mjs` | A real visible Chromium window (app mode) + page→screen coordinates, for Screen Studio |
| `mousectl.swift` | Moves and clicks the real cursor (needs the Accessibility permission of the host app) |
| `scenario.template.mjs` | Template of a recorded scenario (READY / `go` / MARK / DONE protocol) |
| `sheet.swift` | Contact sheet of the frames captured with `playback_capture_frame`, to check an edit in one look |
| `fetch-share.mjs` | Fallback only: downloads the video behind a Screen Studio share link into `public/videos/`. Clips are now exported straight to the repo through Screen Studio's MCP (`project_export`) |

Recording, editing and exporting go through Screen Studio's MCP server (`mcp__screen-studio__*`).
The method and the house style are in the skill `ui-color-palette-blog-video`.

## Setup (in a temporary folder, never in the repo)

```sh
WORK=$(mktemp -d) && cd "$WORK"
npm init -y && npm i playwright && npx playwright install chromium
cp <repo>/scripts/capture/* . && swiftc -O mousectl.swift -o mousectl && swiftc -O sheet.swift -o sheet
export UICP_CAPTURE_DIR="$WORK"
```

## Session (/pro test license)

`app.mjs` loads a Playwright storage state from `~/.config/uicp-capture/session.json`
(or `UICP_CAPTURE_SESSION`), outside the repo. If it does not exist, ask the user for
the test license key, then in a throwaway headless browser (pass the key through an
environment variable, never on disk): User menu → *Manage license* (pick the visible item
with `rectOf`) →
fill *License key* and *License name* → *Activate your license*, and save
`context.storageState({ path: SESSION_PATH })`. Never write the key in a file of the repo,
a log or a report.

## Gotchas learnt the hard way

- Menus render hidden duplicates of their items: use `rectOf` and pick the visible one, or click by coordinates.
- The first load shows a cookie banner and a multi-step "Welcome to the /web beta" dialog: `dismissDialogs`.
- The Contrast ratio section of the Scale panel has two sliders (light and dark foreground), no view switch; a typed value is rounded to 0.1.
- Chrome's "Translate this page?" bubble would be recorded: `openWindow` disables it in the profile.
- Colors combinator: click `[data-feature="/colors"]` (its label is covered by the tab); its sub-tabs are `AI Colors`, `[data-feature="EXTRACT"]` (Image palette), Color harmony, Explorer.
- A palette created from the Colors combinator opens on the **Scale** panel: click the `Colors` button of the right rail to reach the source colors.
- Image palette has no `input[type=file]` in the DOM: click *or click to browse* and answer Playwright's `filechooser` event (no native dialog opens).
- AI generation takes about 25 s: cut it or speed it up at the edit.
- Labels carry invisible Tolgee characters: match by prefix (`button[aria-label^="Select option: None"]`, regexes), never by exact text. The palette title is `input[aria-label="UI Color Palette"]`.
- Selects are buttons labelled `Select option: <current value>` (vision simulation, active color mode).
- Submenus (scale presets, export formats) open to the **left** of the main menu: move the cursor horizontally on the group's row into the submenu, then down; a diagonal opens another group.
- `tab(page, 'Scale')` toggles the panel: calling it when Scale is already open closes it (`setPreset` opens it already).
- A slider knob: hover it, `focus()` it and press Enter to type a value; a real click on a crowded knob drags it.
- A new color mode becomes the active one at once.
- A typed contrast target is met in **HSLuv** (5.5 → 5.55:1); in OKLCH or LCH the shade lands elsewhere (5.5 → 8.15:1). Record contrast-target clips in HSLuv (/pro).
- The number input shows the OS decimal separator (`4,8`) but takes `5.5` typed.
- Without the Accessibility permission, `mousectl` silently does nothing (check: `swift -e 'import ApplicationServices; print(AXIsProcessTrusted())'`).
