---
title: 'Color harmony rules: how to use them in a UI palette'
description: 'The five color harmony rules, applied to a UI palette: choose the hues, give each a role, add neutrals and status colors, and let a scale set the contrast.'
cover: ../../assets/blog/color-harmony-rules-for-ui-palettes.png
coverAlt: 'A color wheel with a complementary pair, blue and orange, leading to five role swatches with their shades: primary, accent, neutral, error and success'
author: Aurélien Grimaud
authorUrl: https://uicp.ylb.lt/network
pubDate: 2027-01-08
tags: [color-harmony, color-scale, contrast, accessibility]
category: Guides
pillar: /capabilities/color-wheel-harmony
seo:
  title: 'Color harmony rules for UI palettes, with examples'
faq:
  - question: Which color harmony rule fits which part of a UI?
    answer: Analogous for a calm brand family (primary, secondary, hover tint), complementary for one accent against the primary, compound for two softer accents, triadic for categories and illustrations, tetradic for charts. The rule picks hues only; each color still needs a scale for lightness and contrast.
  - question: Which color harmony is best for a UI?
    answer: Analogous or complementary for most products. Analogous gives a calm family of brand colors; complementary gives one strong accent against the primary. Triadic and tetradic give more hues than an interface usually needs, so they suit charts and illustrations better than controls.
  - question: Why do colors from a color harmony have different contrast?
    answer: Because a harmony rule keeps the HSL lightness, and HSL lightness is not perceived lightness. A harmony rule keeps the HSL lightness of the base color, but hues at the same HSL lightness don't look equally light. From a blue at 4.72:1 on white, the same rules give colors from 1.51:1 to 7.69:1. Give each color a scale and pick the stops that pass.
  - question: Should status colors come from the color harmony?
    answer: No. Error, warning and success colors need hues that people already read as red, amber and green. Add them as their own source colors, and check that no harmony color sits close enough to one of them to be mistaken for a status.
  - question: How many colors do I need in a UI palette beyond the harmony?
    answer: 'At least five roles: primary, accent, neutral, error and success. A complementary harmony gives two of them, so add a neutral and two status colors as their own source colors.'
---

The five color harmony rules, analogous, complementary, compound, triadic and tetradic, pick hues by their position on the color wheel. In a UI palette, use a rule to choose the hues of your primary and accent colors, then give each hue a scale of shades so that lightness and contrast are set per stop, not by the rule. A harmony never gives you neutrals, status colors or accessible text colors on its own.

This guide shows what each rule does, why its colors don't share a contrast, and how to turn a harmony into five roles in UI Color Palette.

**What you need**: a base color, such as your brand color, and the UI Color Palette plugin in Figma, Penpot, Sketch or Framer. The color wheel is free on every plan and uses no credits.

## What are the five color harmony rules?

A harmony starts from one base color and turns its hue around the wheel. UI Color Palette offers five rules, and each one keeps the saturation and lightness of the base color (on an HSL wheel, as most harmony tools do).

| Rule | Colors | Hues | Typical use in a UI |
| --- | --- | --- | --- |
| Analogous | 3 | The base, and 30° on each side | A calm brand family: primary, secondary, a hover tint |
| Complementary | 2 | The base and its opposite, 180° away | A primary and one accent for calls to action and highlights |
| Compound | 3 | The base, and 30° on each side of its opposite | Two accents that contrast with the primary less harshly than its opposite |
| Triadic | 3 | Three hues 120° apart | Categories, tags, illustrations |
| Tetradic | 4 | Four hues 90° apart | Charts and data series |

The compound rule is what color theory calls a split-complementary. For the definitions, read [what color harmony is](/glossary/color-harmony).

## Why don't harmony colors have the same contrast?

Because the wheel is HSL, and HSL lightness is not what the eye sees. A harmony rule keeps the HSL lightness of the base color, but at the same HSL lightness a yellow looks far lighter than a blue.

Take the blue `#2F6FDE` (HSL 218°, 73%, 53%) and apply every rule. All the colors below have exactly that saturation and lightness in HSL. Their [OKLCH](/glossary/oklch) lightness, a perceptual measure, and their WCAG 2 contrast against white tell another story.

| Rule | Color | OKLCH lightness | Contrast on white |
| --- | --- | --- | --- |
| Base | `#2F6FDE` | 56.3% | 4.72:1 |
| Analogous | `#2FC6DE` / `#472FDE` | 76.2% / 46.9% | 2.05:1 / 7.69:1 |
| Complementary | `#DE9E2F` | 74.3% | 2.32:1 |
| Compound | `#DE462F` / `#C7DE2F` | 60.8% / 85.5% | 4.18:1 / 1.51:1 |
| Triadic | `#DE2F6F` / `#6FDE2F` | 60.0% / 80.4% | 4.43:1 / 1.73:1 |
| Tetradic | `#DE2FC6` / `#DE9E2F` / `#2FDE46` | 63.4% / 74.3% / 78.7% | 3.94:1 / 2.32:1 / 1.80:1 |

The base passes the 4.5:1 that [WCAG requires for body text](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html); only one harmony color does. The values are computed from the hex codes, with the same rotation the color wheel uses.

![Colors of each harmony rule with their OKLCH lightness and contrast on white, from 7.69:1 for #472FDE to 1.51:1 for #C7DE2F](../../assets/blog/color-harmony-rules-for-ui-palettes/same-hsl-lightness.png)

So use a harmony for what it is good at, the hues, and don't use its colors as they come for text or controls. The lightness belongs to the scale.

## How do you turn a harmony into a UI palette?

Give every color a job, then let a scale set its lightness. A scale is a set of lightness stops applied to every source color, so the same stop has about the same perceived lightness, and about the same contrast, whatever the hue. Our article on [perceptual lightness](/blog/perceptual-lightness-explained) shows why.

Here is the complementary harmony of `#2F6FDE` turned into five roles. The OKLCH values and contrast ratios are computed from the hex codes.

| Role | Color | OKLCH (L, C, H) | Contrast on white | Where it comes from |
| --- | --- | --- | --- | --- |
| Primary | `#2F6FDE` | 56.3%, 0.182, 260.6° | 4.72:1 | The base color |
| Accent | `#DE9E2F` | 74.3%, 0.141, 76.2° | 2.32:1 | The complementary hue |
| Neutral | `#5D646F` | 50.1%, 0.020, 259.4° | 5.97:1 | The primary's hue, chroma near 0 |
| Error | `#C9302D` | 55.1%, 0.190, 26.9° | 5.32:1 | Added: a red people read as an error |
| Success | `#298646` | 55.0%, 0.130, 149.9° | 4.57:1 | Added: a green people read as a success |

A few rules make the difference.

- **Keep one hue dominant** — the primary carries buttons, links and focus states. The accent is for the few things that must stand out, such as a badge or a highlight.
- **Use the right stops of the accent** — at 2.32:1 on white, `#DE9E2F` works as a fill under dark text (9.04:1 against black), not as text. For accent text on a light background, take a darker stop of its scale.
- **Derive the neutral from the primary** — the same hue with a chroma close to 0 gives grays for text, borders and surfaces, tinted toward your brand.
- **Add status colors yourself** — a harmony picks hues for harmony, not for meaning. Error, warning and success need a red, an amber and a green that people recognize.
- **Watch for a hue that reads as a status** — the accent above has an OKLCH hue of 76°, the hue of an amber. Next to a warning color, it will be mistaken for one. Make it your warning color, or pick another rule, such as compound, whose accents land elsewhere.

Red and green at the same lightness differ by hue alone, so pair status colors with icons or text, and check them with a simulation, as our [UI palette checklist for color blindness](/blog/designing-for-color-blindness-ui-checklist) explains.

## How do you build a color harmony in UI Color Palette?

The [color wheel](/capabilities/color-wheel-harmony) is one of the ways to start a palette, and you see the colors before the palette exists.

### 1 · Pick a base color and a rule

Open the `Colors combinator`, then `Color harmony`. Set the `Base color`, such as your brand color, with the `Color picker`, then pick one of the five rules in the `Color wheel` menu: `Analogous` (the default), `Complementary`, `Compound`, `Triadic` or `Tetradic`. The swatches update live as you change either one, each with its hex code and the closest color name.

### 2 · Create the palette

Click `New UI Color Palette`: the colors become source colors, and the palette opens with a scale for each. Then choose the stops. Tailwind (11 stops, 50 to 950) is free; Material 3 and most other named presets are /pro. A `Custom` set takes up to 8 stops on /basic and 24 on /pro.

[Pick a base color and a harmony rule in Color harmony, then create the palette](/videos/color-harmony-rules-for-ui-palettes-color-wheel.mp4)

### 3 · Add the neutral and the status colors

In `Source colors`, rename each color after its role, then add the neutral, error and success colors from your table. /basic holds 5 source colors per palette: a complementary harmony leaves room for three more, a tetradic one for only one. /pro removes that cap and adds hue and chroma shifts, per color or for the whole palette.

### 4 · Check contrast

Every shade can show its WCAG 2.1 ratio and APCA score against the light and dark foreground colors; turn the scores on in the shade list. For each role, find the first stop that reaches 4.5:1 for body text and 3:1 for borders and icons. To set those targets once for every color, follow [how to build an accessible color scale](/blog/how-to-build-an-accessible-color-scale).

From Claude or any MCP client, the `create_color_harmony` tool computes the same harmonies from a base color. It also accepts a square type, which gives the same hues as tetradic, and lets you set the spread of analogous colors ([MCP palette tools](https://docs.ui-color-palette.com/mcp/tools/palette#create_color_harmony)).

## Next steps

- **See the rules on the wheel** — the [color harmony generator](/capabilities/color-wheel-harmony) page lists each rule, its hues and where you can use it, from the plugins to Claude.
- **Start from an image instead** — [make a color palette from an image](/blog/color-palette-from-image) applies the same role method to colors extracted from a photo.
- **Read the reference** — the docs cover each tool of the Colors combinator in [Create a color palette](https://docs.ui-color-palette.com/guides/create-a-color-palette#create-a-color-harmony).
