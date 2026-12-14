---
title: 'Protanopia vs deuteranopia: what each one breaks in a UI'
description: 'Protanopia vs deuteranopia in UI: both merge red and green, but only protans see red darker. See which pairs and states fail, and how to test both.'
cover: ../../assets/blog/protanopia-vs-deuteranopia.png
coverAlt: 'An error red chip and a success green chip shown in normal vision, then under protanopia as a dark olive and a light khaki, then under deuteranopia as two close olive tones'
author: Aurélien Grimaud
authorUrl: https://uicp.ylb.lt/network
pubDate: 2027-01-22
tags: [accessibility, color-blindness, contrast, wcag]
category: Guides
pillar: /capabilities/color-blindness-simulation
seo:
  title: 'Protanopia vs deuteranopia in UI design'
faq:
  - question: What is the difference between protanopia and deuteranopia?
    answer: Both are red-green color blindness, but a different cone is missing. People with protanopia have no working L (long-wavelength) cone, so reds also look darker. People with deuteranopia have no working M (medium-wavelength) cone, so reds and greens of similar lightness merge.
  - question: Which is more common, protan or deutan color blindness?
    answer: Deutan types are more common. Colour Blind Awareness gives, among men, about 1% protanopes, 1% protanomalous, 1% deuteranopes and 5% deuteranomalous. The milder anomalous forms are the most frequent.
  - question: Do protanopia and deuteranopia break the same UI colors?
    answer: Mostly, but not exactly. Both merge red and green, and both can turn purple into blue. Only protans lose contrast for red on a dark background, because red looks darker to them. So test red text and icons on dark backgrounds under protanopia, and red-green status pairs under both.
  - question: Should I test protanopia, deuteranopia or both?
    answer: Both. They share the red-green confusion but fail different pairs, and one fix can pass for one type and not the other. Add tritanopia for blue-yellow pairs, and keep a non-color cue everywhere color carries meaning.
  - question: Can UI Color Palette simulate protanopia and deuteranopia?
    answer: Yes. Both are vision simulation modes you set on a color mode, in the plugin for Figma, Penpot, Sketch and Framer. Protanomaly is free; Protanopia, Deuteranopia and the other types need the /pro plan.
---

Protanopia and deuteranopia are the two red-green types of color blindness (protan and deutan for short), and both make red and green look alike. The difference is the missing cone. With protanopia it is the L (long-wavelength) cone, so reds also look darker. With deuteranopia it is the M (medium-wavelength) cone, so a red and a green of similar lightness merge into one olive tone. In a UI, protans lose red text and icons on dark backgrounds, deutans lose red-and-green status pairs, and both lose a color-only error state.

This guide compares the two in UI terms: which color pairs collapse, which states fail, and how to test both with UI Color Palette.

## What is the difference between protanopia and deuteranopia?

Both are inherited red-green deficiencies. The [US National Eye Institute](https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/color-blindness) notes that the most common type makes red and green hard to tell apart, and that about 1 in 12 men have a color vision deficiency.

- **Protanopia** — the L (red) cone does not work. Researchers describe most inherited deficiencies as affecting "the L (protan) or M (deutan) cones" ([Isherwood et al., 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7886061/)). A 2025 review in *Healthcare* adds that in protan defects "reds may appear darker than normal" ([Almustanyir, 2025](https://doi.org/10.3390/healthcare13162031)).
- **Deuteranopia** — the M (green) cone does not work. Reds and greens are confused, but deutan defects "do not cause the darkening of reds observed in protan defects" (same review).
- **Their milder forms** — protanomaly and deuteranomaly reduce sensitivity instead of removing it; deutan types are the more common (see the [types of color blindness](/glossary/color-blindness-types)).

[Colour Blind Awareness](https://www.colourblindawareness.org/colour-blindness/types-of-colour-blindness/) lists what each type is likely to confuse: protanopes confuse black with many shades of red and mid-greens with some oranges, deuteranopes confuse mid-reds with mid-greens and mid-browns. The glossary entry defines all 8 types.

## Which color pairs collapse for each type?

To compare, we simulated the same pairs with the [Machado et al. 2009 model](https://doi.org/10.1109/TVCG.2009.113) (severity 1.0, linear sRGB), then computed the WCAG 2 contrast ratio of each simulated pair. It is a reference model: read the table for the pattern, then check your own palette in the app.

| Pair | Normal vision | Protanopia | Deuteranopia |
| --- | --- | --- | --- |
| Error red `#DC2626` and success green `#16A34A` | 1.47:1 | 2.31:1 | **1.13:1** |
| Orange `#EA580C` and green `#16A34A` (two chart series) | 1.08:1 | 1.56:1 | **1.15:1** |
| Purple `#7C3AED` and blue `#2563EB` | 1.10:1 | **1.13:1** | **1.00:1** |
| Red link `#DC2626` in `#1F2937` body text | 3.04:1 | **2.04:1** | 3.74:1 |
| Red text `#EF4444` on a `#111827` dark background | 4.71:1 | **3.34:1** | 5.63:1 |
| Dark red `#991B1B` and mid green `#22C55E` (the fix) | 3.65:1 | 5.18:1 | 2.96:1 |

![Three color pairs in normal vision, protanopia and deuteranopia, with their contrast ratios](../../assets/blog/protanopia-vs-deuteranopia/pairs-under-protan-and-deutan.png)

Three patterns come out of it:

- **Red and green merge, harder for deutans** — red becomes `#8F801B` and green `#958951` for deuteranopia, two olive tones at 1.13:1. For protanopia, red turns a dark olive (`#635923`) and green a light khaki (`#A49442`). Their lightness differs, but their hue difference is gone.
- **Red gets darker for protans only** — the reds in the last two rows lose contrast for protanopia, and gain it for deuteranopia.
- **Blue and purple converge for both** — in this model, the purple reads as a blue. Colour Blind Awareness lists "some blues with some reds, purples and dark pinks" for protanopes and "light blues with lilac" for deuteranopes.

A ratio close to 1:1 means lightness no longer separates the two colors, so only a hue difference is left, and that is the difference these types lose.

## Which UI states fail for each type?

### Error and success states

A red error and a green success of similar lightness are the textbook failure, above all for deutans. A red border on an invalid field says nothing that a green border on a valid one doesn't. Pair each state with an icon and a message, as the [color blindness checklist for UI palettes](/blog/designing-for-color-blindness-ui-checklist) details.

### Red text and icons on dark backgrounds

Dark mode is where protanopia differs most. Red `#EF4444` on `#111827` passes 4.5:1 for normal vision (4.71:1) and for deuteranopia (5.63:1), then falls to 3.34:1 for protanopia. A destructive button, a red badge or an error message can fade into the background for protans only. Lighten the red in the dark mode, or add an icon.

### Links in body text

A link that differs from the text only by color needs 3:1 against the surrounding text, per WCAG technique [G183](https://www.w3.org/WAI/WCAG22/Techniques/general/G183). A red link in dark gray text just passes in normal vision (3.04:1) and fails for protanopia (2.04:1). Underline links and the question disappears.

### Charts and status badges

Series told apart only by hue, such as orange and green lines, sit at 1.56:1 or less under both types, and a legend then asks readers to match colors they can't tell apart. Label series directly and use patterns or markers. The same goes for status badges: put the word in the badge, so "Paid" and "Overdue" survive even when their green and red merge.

## How do you fix a pair for both types?

Separate the two colors by lightness, then check the result under each type. In the last row of the table, a dark red `#991B1B` and a mid green `#22C55E` are 3.65:1 apart in normal vision, 5.18:1 under protanopia, and 2.96:1 under deuteranopia. The gap survives both, while a hue gap alone did not.

Keep a second cue everywhere color carries meaning, as WCAG [1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) asks. To build lightness spacing into a whole palette, see [how to build an accessible color scale](/blog/how-to-build-an-accessible-color-scale), and for the math on links, borders and labels, [contrast ratio for buttons, borders and text](/blog/contrast-ratio-for-buttons-borders-and-text).

## How do you test protanopia and deuteranopia in UI Color Palette?

UI Color Palette simulates the 8 types on your palette's shades, and the contrast between your light and dark foreground colors and every shade is simulated too. The simulation is always tied to a color mode.

1. **Open your palette** in the plugin for Figma, Penpot, Sketch or Framer.
2. **Create a color mode** for each type, such as `Light – Protanopia` and `Light – Deuteranopia`. A new mode becomes the active one.
3. **Set the simulation** — in the palette settings, the vision simulation applies to the active mode; or, in the mode's parameters (expand with the ellipsis icon), set `Vision simulation mode` for that mode.
4. **Pick `Protanopia`, then `Deuteranopia`** (/pro), and switch between the modes.
5. **Read the shades and scores** — look for pairs that merge, and for shades whose WCAG 2.1 and APCA scores drop. For protanopia, check the red shades against your foreground colors.

The simulation applies to the palette's shades and their contrast scores, not to your screens: use it to choose pairs, then confirm the real UI with people. Through the MCP server, `get_palette` takes the same modes (`PROTANOPIA`, `DEUTERANOPIA`) as a theme's `visionSimulationMode`.

**Plans** — the free /basic plan includes Protanomaly and 2 color modes. The other 7 types, Protanopia and Deuteranopia included, need /pro, which has no limit on color modes. See [pricing](/pricing).

## Next steps

- **See the simulator, type by type** — the [color blindness simulator for UI palettes](/capabilities/color-blindness-simulation) page lists the 8 types and where each is available.
- **Run the full checklist** — [designing for color blindness: a UI palette checklist](/blog/designing-for-color-blindness-ui-checklist) covers status colors, charts, links and focus.
- **Look up the other types** — [types of color blindness](/glossary/color-blindness-types) defines tritan and achromat deficiencies too.
