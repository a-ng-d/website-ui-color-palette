/**
 * Template of a recorded scenario (copy it, rename it, fill in `setup` and the steps).
 *
 *   node my-scenario.mjs > my-scenario.log   # opens the window, runs `setup`, prints READY, waits
 *   touch "$UICP_CAPTURE_DIR/go"            # ...once Screen Studio records: the steps play
 *
 * Protocol (skill ui-color-palette-blog-video): the agent starts the recording through
 * Screen Studio's MCP between READY and `go`, takes t0 = Date.now() when recording_start
 * returns, and stops after DONE. Each `MARK <epoch-ms> <label>` line gives a moment on the
 * recording clock (epoch - t0): that is where the edit trims and zooms.
 * Rhythm: fast. Moves of 0.6-0.8 s, 0.7-1.5 s after each visible change; the 2 s of calm
 * at both ends are cut at the edit.
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import {
  sleep,
  newPalette,
  setColors,
  setPreset,
  setSpace,
  tab,
  rectOf,
} from './app.mjs'
import { openWindow, toScreen } from './win.mjs'

const DIR = process.env.UICP_CAPTURE_DIR ?? process.cwd()
const MOUSECTL = process.env.UICP_MOUSECTL ?? path.join(DIR, 'mousectl')
const GO = path.join(DIR, 'go')
const mouse = (...args) =>
  execFileSync(MOUSECTL, args.map(String), { encoding: 'utf8' }).trim()
const mark = (label) => console.log('MARK', Date.now(), label)
/** Menus and panels render hidden copies: always aim at the visible one. */
const vis = (locator) => locator.filter({ visible: true }).first()

/** Real cursor: glide to a point of the page, then click. Needed for Screen Studio's zooms. */
async function realMove(page, x, y, seconds = 0.7) {
  const p = await toScreen(page, x, y)
  mouse('move', p.x, p.y, seconds)
  await sleep(200)
}
async function realClickAt(page, x, y, seconds = 0.7) {
  await realMove(page, x, y, seconds)
  mouse('click')
  await sleep(300)
}
async function realClick(page, locator, seconds = 0.7) {
  const b = await locator.boundingBox()
  await realClickAt(page, b.x + b.width / 2, b.y + b.height / 2, seconds)
}

// A fresh profile per clip: no palettes left over from another take.
const { context, page } = await openWindow({
  profile: path.join(DIR, `profile-${path.basename(process.argv[1], '.mjs')}`),
})

// ---- setup: NOT recorded. Name the palette so the title bar does not say "Untitled".
await newPalette(page)
await setColors(page, [['Brand', '#2563EB']])
await setPreset(page, 'Frameworks', 'Tailwind, 50-950')
await tab(page, 'Scale')
// TODO: put the app in the state the video starts from, then park the cursor.
await realMove(page, 640, 500, 0.3)

console.log('READY')
while (!fs.existsSync(GO)) await sleep(200)
fs.unlinkSync(GO)

// ---- recorded part
await sleep(2000)
mark('start')
// TODO: steps, e.g.
//   await realClick(page, vis(page.getByRole('button', { name: 'Color space' })))
//   const item = (await rectOf(page, 'LCH')).sort((a, b) => b.y - a.y)[0]
//   await realClickAt(page, item.x, item.y)
//   mark('switch')
//   await sleep(1200)
// Typing: await page.keyboard.type('…', { delay: 50 })
// A file: const [fc] = await Promise.all([page.waitForEvent('filechooser'), realClick(page, browseButton)])
//         await fc.setFiles('/abs/path.png')   // no native dialog opens
mark('end')
await sleep(2000)

console.log('DONE')
await context.close()
