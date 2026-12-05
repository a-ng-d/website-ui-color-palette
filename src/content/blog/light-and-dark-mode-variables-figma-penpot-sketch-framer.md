---
title: 'Light and dark mode variables: Figma, Penpot, Sketch, Framer'
description: 'How Figma, Penpot, Sketch and Framer store light and dark mode colors: modes, token themes, color variables and styles, compared from each vendor’s docs.'
cover: ../../assets/blog/light-and-dark-mode-variables-figma-penpot-sketch-framer.png
coverAlt: 'One blue token, blue-600, stored four ways: a variable with two modes, two token sets under themes, two variables, and a light/dark style'
author: Aurélien Grimaud
authorUrl: https://uicp.ylb.lt/network
pubDate: 2027-01-15
tags: [dark-mode, design-tokens, figma, penpot, sketch]
category: Guides
pillar: /capabilities/light-dark-themes
seo:
  title: 'Dark mode variables in Figma, Penpot, Sketch & Framer'
faq:
  - question: 'Which design tools support light and dark mode variables natively?'
    answer: 'Figma, with variable modes, and Penpot, with token themes, let one color name hold a value per mode. Framer color styles hold a light value and an optional dark one. Sketch color variables hold one value each, and its docs describe no modes. Verified on 2026-12-05 from each vendor’s docs.'
  - question: 'How many variable modes can a Figma collection have?'
    answer: 'Up to 10 on the Professional plan, up to 20 on Organization, and unlimited with extended collections on Enterprise, according to Figma’s plan comparison (verified 2026-12-05). Variable modes are listed for the Professional, Education, Organization, Government and Enterprise plans, not Starter.'
  - question: 'Does Sketch have variable modes for dark mode?'
    answer: 'Not in its documentation, checked on 2026-12-05: a color variable holds one color or gradient. Light and dark then take two variables, such as Primary/light and Primary/dark, grouped under Primary. Sketch 2026.4 added a Theme property for component variants, which is not a variable mode.'
  - question: 'Can a Framer site follow the visitor’s dark mode?'
    answer: 'Yes. A Framer color style has a light value and an optional dark value, and the published site can follow the light or dark appearance set on the visitor’s device, according to Framer Academy (verified 2026-12-05).'
  - question: 'How do Penpot themes handle light and dark mode?'
    answer: 'One common setup: put tokens with the same names in a Light set and a Dark set, then create a Light and a Dark theme that each enable one set. Themes in the same group, such as Mode, are exclusive: only one is active at a time.'
---

As of 2026-12-05, according to each vendor's documentation, Figma and Penpot store several modes per color name, Framer stores a light and an optional dark value per color style, and Sketch stores one value per color variable, so light and dark are two variables. In Figma, one variable holds a value per mode. In Penpot, tokens with the same name sit in a Light and a Dark set, and a theme picks the set.

The table and sections below compare the four tools from their own documentation, then show what UI Color Palette writes in each one when you sync a palette with a light and a dark mode.

## How do Figma, Penpot, Sketch and Framer compare for light and dark mode?

| Feature | Figma | Penpot | Sketch | Framer |
| --- | --- | --- | --- | --- |
| Where colors live | Variables, in collections | Design tokens, in sets | Color variables | Color styles |
| One name, a value per mode | Yes, one value per mode | Yes, the same token name in each set | No — one value per variable (no modes documented) | A light and an optional dark value |
| How many modes | Up to 10 per collection (Professional), 20 (Organization), unlimited with extended collections (Enterprise) | No limit stated | — | Two: light and dark |
| How you switch | Apply a mode to an object or page; objects on Auto follow their parent | Activate a theme in the Themes menu; saved in the file for everyone | Pick another variable on each layer | The canvas shows both; the published site can follow the device |
| Several dimensions (mode × brand) | — | Theme groups, one active theme per group | — | — |
| Files | Import DTCG JSON; export modes to JSON | Import and export DTCG JSON, one file or one per set | Imports color variables from Figma files (2026.4); no token files documented | No token files documented |

Verified on 2026-12-05 from each vendor's documentation, listed in [Sources](#sources). A dash means the docs don't cover it.

![One token, blue-600, in four tools: a Figma variable with Light and Dark modes, Penpot sets and themes, two Sketch variables, a Framer light/dark style](../../assets/blog/light-and-dark-mode-variables-figma-penpot-sketch-framer/one-token-four-tools.png)

## Figma: variable modes

In Figma, "each mode stores one value per variable", and modes are the columns of a collection; the left-most column is the default mode. A light and a dark mode are two columns of the same color variables.

- **Applying a mode** — select an object or a page and apply a variable mode in the right sidebar. Objects are set to Auto by default and take the mode of their parent container, so objects left on Auto follow it.
- **Modes per plan** — Figma's plan comparison lists up to 10 modes per collection on Professional, up to 20 on Organization, and unlimited modes with extended collections on Enterprise. Variable modes are listed for the Professional, Education, Organization, Government and Enterprise plans, not Starter.
- **Files** — Figma imports tokens from a JSON file in the Design Tokens Community Group (DTCG) format, and exports variable modes to JSON.
- **Prototypes** — a "Set variable mode" action switches modes while prototyping. The docs say nothing about following the operating system's appearance.

## Penpot: token sets and themes

Penpot organizes design tokens, including a color type, in sets, and a theme chooses which sets apply. One common setup for light and dark mode: tokens with the same names in a `Light` set and a `Dark` set, and a `Light` and a `Dark` theme that each enable one of them.

- **Groups** — themes can be grouped, such as Mode (Light, Dark) or Brand. "Only one of the themes in this group can be active", but themes from different groups can be active together, which combines a mode and a brand.
- **Precedence** — when a token appears in several active sets, the set that comes last in the list wins, "similar to how Cascading Style Sheets work".
- **Switching** — themes are switched from the Themes menu, and the active themes are saved in the file, so everyone who opens it sees the same one.
- **Files** — tokens follow the W3C DTCG draft format and are imported and exported as one JSON file or one file per set, with `$themes.json` and `$metadata.json`.

## Sketch: color variables

A Sketch color variable is a color or a gradient that "synchronize[s] across your document"; change it once and every layer that uses it updates. Variables can be local or shared in a library. The documentation describes no mode or theme for them, so one variable holds one value.

- **Light and dark** — keep two sets of variables. The docs give a naming example, `Primary/light` and `Primary/dark`, which groups both under `Primary`. Switching a design means picking the other variable on each layer.
- **Sketch 2026.4 (Ghent)** — it imports color variables from Figma files, and component variants can have a Theme property (Dark, Light). That property belongs to components, not to color variables.

## Framer: color styles with a dark value

A Framer color style has a `light` value, the default, and a `dark` value, which is optional. Apply the style, and the canvas lets you review both.

- **Published site** — it can follow the light or dark appearance chosen on the visitor's device, using the values of your color styles.
- **Modes** — the documentation describes light and dark only: two values per style.
- **Files** — no token import or export is documented; plugins can create and update color styles through the Plugin API.

## What does UI Color Palette write in each tool?

UI Color Palette builds one palette with [light and dark color modes](/capabilities/light-dark-themes) and syncs it to the format of each tool. The method behind the two modes, with measured contrast, is in our guide to a [light and dark mode color palette](/blog/light-and-dark-mode-color-palette).

| Tool | What the sync creates |
| --- | --- |
| [Figma](/figma) | One variable per shade, in one collection named after the palette, and one variable mode per color mode. Each variable's description says whether it is the source color or a generated shade and, for a generated shade, gives its lightness and its WCAG and APCA scores. If your Figma plan caps the modes, the extra mode is skipped with a warning. |
| [Penpot](/penpot) | When the palette has color modes, one token set per mode, named `<palette>/<mode>`, and one Penpot theme per mode in a group named after the palette. You link each theme to its set in Edit themes. |
| [Sketch](/sketch) | One flat swatch per shade and per mode, since Sketch has no mode switching. Swatches carry no lightness or contrast description, and are matched by name, so renaming a source color creates new ones. |
| [Framer](/framer) | One color style per shade, with the shade as its light value and the mirror shade of the same scale as its dark value; the source color keeps one value in both. This approximates the palette's modes rather than reproducing them. |

UI Color Palette calls these light and dark variants color modes. Every sync can run again safely: Figma and Penpot reuse existing variables, modes, sets and themes, and Sketch matches swatches by name. On the free [/basic plan](/pricing), a palette has up to 2 color modes and syncing uses your monthly credits; /pro lifts both limits.

## Which design tool should you pick for light and dark mode variables?

For design token files, Penpot's tokens follow the W3C DTCG draft format and Figma imports DTCG JSON and exports its modes to JSON; Sketch imports color variables from Figma files, and Framer documents no token file.

- **A product with light, dark and more modes** — Figma modes and Penpot themes both keep one name per color. Penpot theme groups combine a mode with another dimension, such as a brand.
- **A website that follows the visitor's setting** — Framer color styles switch with the device on the published site, within two modes.
- **A Sketch library** — plan two sets of variables with a naming convention, and keep the light and dark values in sync yourself.

## Sources

Verified on 2026-12-05. We re-check vendor facts every quarter.

- Figma: [Modes for variables](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables), [Compare Figma plans and features](https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features)
- Penpot: [Design tokens](https://help.penpot.app/user-guide/design-systems/design-tokens/)
- Sketch: [Color Variables](https://www.sketch.com/docs/designing/styling/color-variables/), [Sketch 2026.4 (Ghent) changelog](https://www.sketch.com/changelog/ghent/)
- Framer: [Light and dark mode](https://www.framer.com/academy/lessons/light-dark-mode), [ColorStyle, Plugin API](https://www.framer.com/developers/reference/plugins-color-style)
- UI Color Palette: how the [light and dark themes](/capabilities/light-dark-themes) sync to each tool
