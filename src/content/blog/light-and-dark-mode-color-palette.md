---
title: 'Light and dark mode color palette: one palette, two themes'
description: 'Build a light and dark mode color palette from one set of colors: what stays, what changes, which color pairs break when you reverse the scale, and the fix.'
cover: ../../assets/blog/light-and-dark-mode-color-palette.png
coverAlt: 'The same billing screen in a light and a dark color mode, each above its blue and gray scales, the dark scale in reverse order'
author: Aurélien Grimaud
authorUrl: https://uicp.ylb.lt/network
pubDate: 2027-01-12
tags: [dark-mode, color-scale, contrast, design-tokens]
category: Guides
pillar: /capabilities/light-dark-themes
seo:
  title: 'Light and dark mode color palette guide'
faq:
  - question: 'Should dark mode use the same hues as light mode?'
    answer: 'Yes, keep the same hues. Keep the same source colors and stop names, and change the lightness behind each stop. Your brand stays recognizable, and code that uses blue-600 keeps working in both modes.'
  - question: 'Can I just invert my light palette for dark mode?'
    answer: 'Reversing the scale is a good start: text on a background keeps about the same contrast. It breaks fills with a fixed label, such as a blue button with white text: on Tailwind stops from a #2563EB blue, its label drops from 6.91:1 in light mode to 3.54:1 in dark mode. Check those pairs one by one.'
  - question: 'Why does my button fail contrast only in dark mode?'
    answer: 'Because its label color stayed the same while the fill behind it got lighter. Use a label that follows the mode, such as your page background color, or point the button token to a darker stop in the dark mode.'
  - question: 'Do borders need contrast in dark mode too?'
    answer: 'Yes. WCAG 2.1 asks for 3:1 for the borders that identify a control, such as an input, in every mode. On Tailwind stops from a #6B7280 gray, gray-500 reaches 4.13:1 on a gray-50 page in light mode and 4.19:1 in dark mode, and gray-400 falls just under 3:1 in dark mode.'
---

A light and dark mode color palette is one palette with two themes: the colors and stop names stay, and the lightness behind each stop changes. Reverse the scale for dark mode and text on a background keeps its contrast. What breaks are fills with a fixed label, such as a blue button with white text, which falls from 6.91:1 to 3.54:1 in our test palette. Fix those with a label that follows the mode, or a token that points to another stop.

This guide measures what happens on a real palette, then builds both modes in UI Color Palette.

**What you need**: a palette with your colors and a gray, and the UI Color Palette plugin in Figma, Penpot, Sketch or Framer. The free /basic plan includes 2 color modes, a Light and a Dark one.

## What stays and what changes between light and dark mode?

A color mode is one theme of your palette, such as light or dark: it shares the source colors and has its own lightness scale, background and text colors. Think of dark mode as the same palette read in another light, not as a second palette.

- **What stays** — the source colors (your hues), the stop names (`blue-600`, `gray-50`), and the role of each color. Code and design files that name `blue-600` work in both modes.
- **What changes** — the lightness behind each stop, the page background, and the text colors you measure contrast against. Sometimes also which stop a role points to.

In UI Color Palette, that split is built in.

## What happens when you reverse the scale?

Reversing a scale swaps the lightness of its stops around the middle: `50` takes the lightness of `950`, `100` the one of `900`, and so on, while `500` stays put. Light surfaces become dark ones, and dark text becomes light text, without renaming anything.

Here is a palette on the Tailwind stops (50 to 950), in [OKLCH](/glossary/oklch), with a blue `#2563EB` and a gray `#6B7280`. In this example, the light mode uses the preset's linear scale, from 96% to 16% lightness, 8 points apart (a saturated blue can't reach both ends in sRGB, so its own shades run from about 92% to 18%); the dark mode reverses it. The shades come from UI Color Palette's engine, and the ratios are WCAG 2 contrast ratios computed from their hex codes.

Contrast of six common UI pairs in the same palette, in light mode and in dark mode with a reversed scale:

| UI pair | Tokens | Light mode | Dark mode |
| --- | --- | --- | --- |
| Body text | `gray-900` on `gray-50` | 14.69:1 | 13.57:1 |
| Muted text | `gray-600` on `gray-50` | 5.81:1 | 5.75:1 |
| Input border | `gray-500` on `gray-50` | 4.13:1 | 4.19:1 |
| Link | `blue-600` on `gray-50` | 6.15:1 | 5.49:1 |
| Button, white label | white on `blue-600` | 6.91:1 | **3.54:1** |
| Button, `gray-50` label | `gray-50` on `blue-600` | 6.15:1 | 5.49:1 |

![Six UI color pairs in light and dark mode: all pass in both except the blue button with a white label, 3.54:1 in dark mode](../../assets/blog/light-and-dark-mode-color-palette/reversed-scale-pairs.png)

In this palette, every pair that puts one stop on another stop keeps passing after the reversal, with a slightly different ratio, because both sides move together. The button with a white label doesn't: white stays white, while `blue-600` goes from `#134ED1` to `#4483FF`, a lighter blue. At 3.54:1, a label at normal text size fails the 4.5:1 that [WCAG requires for text](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html).

## Which pairs break, and how do you fix them?

Look for any color that doesn't come from the scale: white, black, or a hex code typed by hand. Each one is a pair that won't follow the mode.

- **Use a label that follows the mode** — give the button the page background color, `gray-50`, as its label. It is light in light mode and dark in dark mode, and passes in both: 6.15:1 and 5.49:1. No setting per mode.
- **Or point the token to another stop** — keep a white label and use `blue-400` for the button in dark mode. After the reversal, it holds `#134ED1`, the light mode's `blue-600`, so the button keeps its 6.91:1. A link can't follow: `blue-400` gives only 2.81:1 on the dark page, so the link and the button need two tokens.
- **Check borders like text** — the borders that identify a control need 3:1 under the [non-text contrast rule](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html). `gray-500` passes in both modes; `gray-400` lands at 3.01:1 in light mode, barely passing, and 2.98:1 in dark mode, just under the line.
- **Let surfaces rise** — in dark mode, a raised card on `gray-100` sits a little lighter than the page on `gray-50`, which is how dark interfaces usually show elevation. In this palette, the reversal gives it to you.

A token that points to a different stop per mode is a semantic token: `button.background` → `blue-600` in light, `blue-400` in dark. Our article on [primitive and semantic color tokens](/blog/primitive-vs-semantic-color-tokens) explains the two layers, and [contrast ratios for buttons, borders and text](/blog/contrast-ratio-for-buttons-borders-and-text) gives the targets for each element.

## How do you build light and dark modes in UI Color Palette?

Start from a palette that holds your colors, picked for example with the [color harmony rules](/blog/color-harmony-rules-for-ui-palettes), and a gray. The [light and dark modes](/capabilities/light-dark-themes) page lists every setting of a mode; the steps below apply the method.

### 1 · Add a Light and a Dark mode

In `Color modes`, create a mode and rename it `Light`, then add a second one named `Dark` (2 modes on /basic, no limit on /pro). A new mode becomes the active one.

### 2 · Set the background and the text colors of each mode

In the `Dark` mode's `More parameters`, set its `Light foreground color` and `Dark foreground color`: every contrast score of the mode is measured against them. Its `Document background`, used for the documents the plugin generates, can be dark too.

### 3 · Reverse the dark mode's scale

With the `Dark` mode active, click `Reverse stops`, in the Lightness section of the scale. Only the active mode's scale is reversed. Then adjust the stops that need it: move their lightness, or type the contrast ratio a stop must reach, and check the resulting score, which can land away from the target in OKLCH. Each mode keeps its own scale, so the light mode doesn't move.

[Add a Dark color mode and reverse its scale in UI Color Palette](/videos/light-and-dark-mode-color-palette-reverse.mp4)

### 4 · Check every mode

Switch between the modes to read the WCAG 2.1 ratio and APCA score of each shade in each one. Check the pairs from the table above, and every color you use outside the scale.

### 5 · Sync or export both modes

Sync the palette to get a variable mode per color mode in Figma, or a token set and a theme per mode in Penpot, where you link each theme to its set in Edit themes; in CSS, each mode gets its own block of variables, selected with a `data-theme` attribute (the CSS export is free).

To bind tokens like `button.background` to a different stop per mode, build a semantic layer on the palette with Claude or the MCP server, as the [semantic color system](/capabilities/semantic-color-system) page shows.

## Next steps

- **See how modes reach your tools** — the [dark mode color palette](/capabilities/light-dark-themes) page shows what each mode becomes in Figma, Penpot, Sketch, Framer and your code.
- **Set the contrast of every stop first** — [how to build an accessible color scale](/blog/how-to-build-an-accessible-color-scale) sets contrast targets on the stops, so both modes start from a scale you can trust.
- **Read the reference** — the docs cover color modes in [Manage a color palette](https://docs.ui-color-palette.com/guides/manage-a-color-palette#create-color-modes).
