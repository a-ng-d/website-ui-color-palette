---
title: 'OKLab vs OKLCH: one space, two ways to read it'
description: 'OKLab and OKLCH are one color space written two ways. What differs, when to use each for gradients, scales and CSS, and what changes in a UI palette.'
cover: ../../assets/blog/oklab-vs-oklch.png
coverAlt: 'One blue swatch between a grid of a and b axes and a dial of chroma and hue, both marking the same point of the same color space'
author: Aurélien Grimaud
authorUrl: https://uicp.ylb.lt/network
pubDate: 2027-01-19
tags: [color-spaces, oklab, oklch, css]
category: Guides
pillar: /capabilities/oklch-lch-color-spaces
seo:
  title: 'OKLab vs OKLCH: differences and when to use each'
faq:
  - question: Is OKLab the same as OKLCH?
    answer: Yes, they are the same color space. OKLab writes a color as lightness plus two Cartesian axes, a and b; OKLCH writes the same color as lightness, chroma and hue. The lightness is identical, and you can convert one into the other without loss.
  - question: Which is better for gradients, OKLab or OKLCH?
    answer: OKLab for natural blends, OKLCH for vivid ones. CSS color-mix() blends in OKLab by default, and a straight line between two colors passes through a duller midpoint. In a gradient, name the space yourself; mixing in OKLCH sweeps the hue and keeps the chroma, so blue to red stays saturated through purple.
  - question: Should I use OKLab or OKLCH for design tokens and color scales?
    answer: OKLCH. A scale is lightness steps with the hue held and the chroma adjusted, and those are the three channels of OKLCH. OKLab hides hue and chroma inside a and b, which makes them harder to read and edit.
  - question: Is OKLab better than CIELAB?
    answer: For most UI work, yes. Both write a lightness and two axes a and b, but Björn Ottosson wrote of CIELAB and CIELUV that "blue hues are predicted badly", and built OKLab to predict hue well. Keep CIELAB for print, ICC and measured colors.
  - question: Does UI Color Palette give different shades in OKLab and OKLCH?
    answer: No. In the two palettes we tested, every shade came out with the same hex code in both spaces, with and without hue and chroma shifts. OKLCH is the default and works on every plan; OKLab is a /pro option.
---

OKLab and OKLCH are the same color space, written two ways. OKLab gives a color as lightness plus two Cartesian axes, `a` and `b`; OKLCH turns those two axes into a chroma and a hue angle. Use OKLab when you mix or interpolate colors, and OKLCH when you design a scale or control hue and chroma by hand. In CSS, `oklab()` and `oklch()` write the same color, and `color-mix()` blends in OKLab unless you name another space.

In the two palettes we tested, both spaces produced the same shades in UI Color Palette, so the choice is about how you read a color. This guide shows the difference, with numbers.

## OKLab vs OKLCH at a glance

[Björn Ottosson published OKLab in 2020](https://bottosson.github.io/posts/oklab/) to predict perceived lightness, chroma and hue well. OKLCH is its cylindrical form, and CSS has a function for each.

| | OKLab | OKLCH |
| --- | --- | --- |
| Coordinates | `L`, `a`, `b` | `L`, `C`, `h` |
| Kind | Cartesian (rectangular) | Polar (cylindrical) |
| Lightness `L` | 0 to 1 | 0 to 1, the same value |
| Color axes | `a` green to red, `b` blue to yellow; ±0.4 = ±100%, rarely beyond ±0.5 | `C` chroma, 100% = 0.4, rarely beyond 0.5; `h` hue angle in degrees |
| CSS function | `oklab(L a b)` | `oklch(L C h)` |
| Default of CSS `color-mix()` | Yes | No, name it with `in oklch` |
| Hue at zero chroma | `a` and `b` are both 0, a clear point | Hue is undefined (powerless) |
| Natural use | Mixing, gradients, image processing | Scales, tokens, hue and chroma control |

Ranges and syntax come from MDN's pages on [`oklab()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklab) and [`oklch()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch). Both functions have worked in every major browser since May 2023.

## How is OKLCH derived from OKLab?

[CSS Color 4 defines `oklch()`](https://www.w3.org/TR/css-color-4/#color-type) as an Oklab color given by lightness, chroma and hue "using the OkLCh cylindrical coordinate model". The conversion is two lines, and it loses nothing: chroma is the distance of the point from the center of the `a`/`b` plane, and hue is its angle.

```text
C = √(a² + b²)
h = atan2(b, a), in degrees
```

Take the blue `#2563EB`. In OKLab it is `oklab(0.546 -0.027 -0.214)`, and in OKLCH, `oklch(0.546 0.215 262.9)`. Same lightness, same point, two descriptions: `a` and `b` say where the color sits on a grid, `C` and `h` say how far it is from gray and in which direction.

![The a and b plane with the blue #2563EB: read as a = -0.027 and b = -0.214 on the grid, and as chroma 0.215 and hue 262.9 degrees on the dial](../../assets/blog/oklab-vs-oklch/one-space-two-readings.png)

## When does the OKLab reading help?

When you combine colors. Among the requirements Ottosson sets for OKLab: "Blending two colors should result in even transitions." A straight line in `a` and `b` gives you that, with no angle to unwrap and no direction to choose.

CSS agrees: MDN says `color-mix()` uses `oklab` [when no color space is given](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix). In a gradient, name the space yourself, with `in oklab` or `in oklch`.

```css
background: color-mix(in oklab, #2563eb 50%, #ef4444);
background: linear-gradient(in oklch, #2563eb, #ef4444);
```

Mix the blue `#2563EB` with the red `#EF4444`, half and half, and the two readings part ways. We computed the midpoints from Ottosson's published matrices.

| Midpoint of `#2563EB` and `#EF4444` | Lightness | Chroma | Hue | Hex (approx.) |
| --- | --- | --- | --- | --- |
| Ends: blue / red | 0.546 / 0.637 | 0.215 / 0.208 | 262.9° / 25.3° | `#2563EB` / `#EF4444` |
| Mixed in OKLab | 0.591 | 0.102 | 322° | `#9A68A1` |
| Mixed in OKLCH | 0.591 | 0.212 | 324° | `#B742C2` |

The OKLab midpoint is a muted purple: the straight line cuts across the middle of the plane, so the chroma drops to about half. The OKLCH midpoint sweeps the hue through purple and keeps the chroma of the ends. Neither is wrong. `in oklab` gives a blend that stays between the two colors, and `in oklch` gives the vivid one, which suits a gradient you want to keep colorful.

![Two gradient strips from blue to red, mixed in OKLab with a muted purple midpoint and in OKLCH with a vivid purple midpoint, beside the a and b plane showing a straight path and a curved one](../../assets/blog/oklab-vs-oklch/blue-to-red-midpoint.png)

Mixing in a polar space has a rule: CSS takes the [shorter arc between the two hues](https://www.w3.org/TR/css-color-4/#hue-interpolation) unless you say otherwise. Blue to red goes through purple, as above. Add `longer hue` to go the other way, through green and yellow.

## When does the OKLCH reading help?

When you design. A color scale is lightness steps with the hue held and the chroma managed, and those are the three channels of OKLCH.

- **Hold a hue** — keep `h` fixed and change `L`: you get tints and shades of one color. In OKLab, holding the hue means moving `a` and `b` together in a fixed ratio.
- **Make a color calmer** — lower `C`. In `a` and `b`, you scale two numbers at once.
- **Shift a hue** — add degrees to `h`. The same move in OKLab is a rotation.
- **Read a token** — `oklch(0.546 0.215 262.9)` tells you it is a mid-light, strong blue. `oklab(0.546 -0.027 -0.214)` doesn't.

The lightness itself is the same in both, and it is the part that makes the steps look even from one hue to the next; [perceptual lightness explained](/blog/perceptual-lightness-explained) covers it, and [OKLCH vs HSL](/blog/oklch-vs-hsl-for-ui-palettes) shows what it replaces.

One catch: a gray has no hue, because with a chroma of 0 every angle gives the same color, so [CSS Color 4 treats the hue as powerless](https://www.w3.org/TR/css-color-4/#powerless) and a mix with a gray takes its hue from the other color. In OKLab, a gray is simply `a = 0` and `b = 0`.

## Does the choice change a UI palette in UI Color Palette?

The color space is a setting of each palette. It is stored with the palette's source colors, while the scale belongs to each color mode (a theme, in the specs), so changing it leaves your stops and source colors alone and recomputes the shades. OKLCH is the default on every plan; OKLab is available on [/pro](/pricing). Both work in Figma, Penpot, Sketch and Framer.

We compared the two on real palettes, using the MCP `get_palette` tool:

- **A Tailwind scale from `#2563EB`** — the 11 stops and the source color came out identical in OKLCH and in OKLab: `600` is `#134ED1`, `500` is `#2B68EE`, `400` is `#4483FF`, in both.
- **A 6-stop scale from `#16A34A`**, with a +40° hue shift and chroma reduced to 60% — identical again, shade by shade.

So for shades, picking OKLab over OKLCH changes nothing we could measure, and OKLCH is the one you can read. Where the two differ is outside the scale. The color space of an export is a choice of its own, not the palette's:

- **CSS export** — offers OKLCH (the default), LCH, P3, RGB, HEX and HSL whatever the palette's space; it has no `oklab()` option.
- **Universal JSON export** — lists every shade in every space, `oklab` and `oklch` included. It is available in Figma, Penpot and Sketch, not in Framer, and needs /pro.
- **What follows the palette's space** — the `Color space` values in the documents the plugin generates, the color-space column of the readability report you ask [Claude](/claude) for, and the output of the Claude skills.
- **Mixing in your CSS** — nothing to set in the plugin: write `color-mix(in oklab, …)` over your tokens.

To switch a palette, open the palette settings, or the settings of the preview panel while you edit, and pick a color space; the change applies at once. The [color spaces page](/capabilities/oklch-lch-color-spaces) lists the eight spaces the product supports.

## How does OKLab compare with CIELAB?

Both write a color as a lightness and two opponent axes, `a` and `b`, so OKLab reads like [CIELAB](/glossary/cielab) with better predictions. Ottosson wrote of CIELAB and CIELUV: "Largest issue is their inability to predict hue. In particular blue hues are predicted badly." OKLab was built to fix that.

CIELAB stays the reference when colors come from measurement. [CSS Color 4 notes](https://www.w3.org/TR/css-color-4/#cie-lab) that its D50 white point is the one of ICC profile connections, of image editors with Lab editing and of spectrophotometers. Keep it for print, ICC and measured brand colors. For the design-system choice between LCH and OKLCH, see [LCH vs OKLCH](/blog/lch-vs-oklch-for-design-systems).

## OKLab or OKLCH: which should you use?

- **Designing a scale or tokens** — OKLCH, the default.
- **Mixing colors in CSS** — OKLab, which `color-mix()` already uses. In a gradient, name it with `in oklab`, or `in oklch` when you want the colors to stay vivid.
- **Reading or tweaking a color by hand** — OKLCH.
- **Coming from CIELAB or LCH** — see [How does OKLab compare with CIELAB?](#how-does-oklab-compare-with-cielab) and, for a design system, [LCH vs OKLCH](/blog/lch-vs-oklch-for-design-systems).

## Next steps

- **Try both spaces on your palette** — [install the plugin](/download), then pick a color space in the palette settings.
- **Pick the space of your palette** — the [color spaces page](/capabilities/oklch-lch-color-spaces) covers every space the product supports, and the plan each needs.
- **Read the definitions** — [OKLab](/glossary/oklab) and [OKLCH](/glossary/oklch) in the glossary.
- **Decide between the older and newer spaces** — [LCH vs OKLCH for design systems](/blog/lch-vs-oklch-for-design-systems).
- **Use OKLCH in Tailwind v4** — [generate a Tailwind v4 OKLCH palette from Figma](/blog/tailwind-v4-oklch-palette-from-figma).
