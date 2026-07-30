# Kochkompass — Visual Style Guide

Extracted from 7 reference images (`reference/*.jpeg`). This document distills the shared design DNA across all references into actionable rules for building the website. Read this before writing any HTML/CSS/component code.

## 1. Mood & Concept

The references share an **atmospheric, escapist, "journey" mood** — mountains, forests, moons, pagodas, travelers. Even though the subjects differ (dashboard UI, landing pages, icon cards), every image tells a small story through illustration rather than stating facts through plain UI chrome.

Translate this for Kochkompass as: cooking is a **journey/exploration**, not a chore. The site should feel like discovering a place (a recipe, a region, a season) rather than browsing a database. Lean into:

- Wonder and warmth over sterility
- Illustration/render as the emotional anchor of a section, not decoration bolted onto text
- A "compass" motif fits naturally — direction, discovery, terrain — reinforce it visually (paths, waypoints, horizons) rather than literally (no cliché compass-rose icons everywhere)

## 2. Color System

Every reference pairs a **cool/deep base** with a **warm glow accent**. This warm-on-cool contrast is the single most consistent signature across all 7 images — it's what makes each hero feel alive instead of flat.

| Role              | Examples in references                                                                                                                   | Guidance                                                                                                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base / background | near-black green (`3d-forest`), deep indigo/navy (`fantasy-dashboard`, `studio`, `fantasy-forest`), deep forest green (`nature-landing`) | Default to a dark or richly saturated base, never plain white/gray. Pick ONE base hue family for Kochkompass (e.g. deep forest green or warm charcoal) and stay in it. |
| Glow / accent     | warm orange-peach (moon glow, sunset, firelight), soft pink/lavender (`kamui`), golden amber (leaf, pagoda lantern)                      | Use a warm glow color sparingly as the "hero" light source — behind a subject, inside a card, on a CTA. It should look like a light source, not a flat fill.           |
| Secondary accent  | violet/magenta gradients (`studio`, `fantasy-forest`)                                                                                    | Optional — use for playful/premium sections, not required everywhere.                                                                                                  |
| Neutral text      | off-white / cream (`#F5F1E8`-ish), never pure `#FFFFFF` on dark                                                                          | Body copy on dark backgrounds should be warm-tinted white, not stark white.                                                                                            |
| Card surfaces     | translucent dark panels, slightly lighter than the page background, with a soft top-light gradient                                       | Cards float above the background — they are never flat single-color slabs.                                                                                             |

**Rule of thumb:** pick a dark/saturated base + one warm glow + optional cool secondary gradient. Never introduce a fourth unrelated hue family into one screen.

## 3. Typography

- **Headlines are large, bold, and confident.** `travel-landing-page` uses an oversized single-word display headline ("VISITE") that dominates the fold — don't be afraid of scale.
- Sans-serif throughout, geometric/humanist grotesque style (not serif, not script) — clean and modern even where the illustration is painterly/fantastical.
- Weight contrast matters more than font-family variety: pair a **heavy/bold headline** with **regular-weight body text** at a noticeably smaller size. Avoid mid-weight sameness.
- Body copy is short and scannable — bullet lists (`3d-forest-icon-card`) or 2–3 line paragraphs (`nature-landing`, `studio`), never dense blocks.
- Small caps or letter-spaced micro-labels (e.g. "NATURE" tag, nav items) are used as quiet structural markers above headlines.

## 4. Layout & Composition

- **Illustration/render owns the top of the fold.** Text overlays or sits directly beside/below it — the visual is never an afterthought thumbnail.
- Generous negative space around the hero subject lets the glow/gradient breathe (see `kamui`, `travel-landing-page`).
- Content below the hero breaks into a **card grid** (2–4 columns) — icon+title+short text, or image+title+text. Consistent rounded-corner radius across all cards in a section.
- Sections alternate background treatment (e.g. dark hero → lighter/textured panel → dark footer) to create rhythm, as seen in `nature-landing-page`'s stacked color blocks.
- Nav bars are minimal: logo/wordmark left, 4–6 text links center/right, one pill-shaped CTA button standing out via color or gradient.

## 5. Imagery & Illustration Style

Two acceptable illustration modes appear across the set — pick one as primary for Kochkompass and use it consistently:

1. **Painterly/vector environmental illustration** (`kamui`, `fantasy-forest`, `travel-landing-page`) — atmospheric gradients standing in for lighting, soft depth-of-field via blur/haze, small living details (birds, falling leaves, lanterns) that add narrative without clutter.
2. **Soft 3D render / claymation-style objects** (`3d-forest-icon-card`, `fantasy-dashboard`, `studio`) — rounded, toy-like geometry, soft ambient occlusion, subtle self-shadowing, glowing rim light. Friendly and tactile rather than photorealistic.

Photography (`nature-landing-page`'s leaf macro shots) is used as a **supporting texture**, not the hero — treat real photos as accents (ingredient close-ups, texture panels) rather than full-bleed heroes if going the illustration route.

**Universal illustration rules:**

- Every illustrated scene has ONE clear focal light source (moon, sunset, lantern, fire) that motivates all the glow/gradient work around it.
- Depth is created with atmospheric haze/blur on distant elements, not hard layering.
- Cute/rounded silhouettes over sharp/angular ones (trees, mountains, and objects all have soft, bulbous forms).

## 6. UI Components

- **Buttons:** pill-shaped (fully rounded ends), solid warm color or gradient fill for primary CTAs, outline/ghost style for secondary actions. Never sharp-cornered rectangles.
- **Cards:** rounded corners (large radius, ~16–24px equivalent), soft drop shadow or glow, dark translucent fill with a subtle lighter gradient at the top edge to suggest a light source above.
- **Badges/tags:** small pill shape, colored background distinct from the card, uppercase or small-caps label (see "NATURE" tag).
- **Icons:** simple flat glyphs inside a colored circular or rounded-square badge — never raw unstyled icons floating in text.
- **Widgets (if dashboard-style UI is needed):** glassmorphism — semi-transparent panels, soft blur backdrop, thin light borders, icon+label+value layout (see `fantasy-dashboard-ui`).

## 7. Lighting & Effects

- **Glow is the primary special effect.** Soft radial light blooms behind key subjects (moons, lanterns, product objects) — implement via soft box-shadows / radial gradients, not hard glows.
- Gradients are smooth and directional (diagonal or radial), used for backgrounds, buttons, and card edges — never harsh linear banding.
- Subtle particles/sparkle accents (stars, floating petals, leaves) add liveliness in fantasy-leaning sections — use sparingly, never as full-screen noise.
- Shadows are soft and colored (tinted toward the base hue), not neutral gray — this keeps dark sections feeling rich instead of muddy.

## 8. Do / Don't

**Do:**

- Commit to one dark/saturated base palette + one warm glow accent per page.
- Let hero illustration carry the emotional weight; keep hero copy short.
- Use pill shapes for every clickable button and tag.
- Keep card grids rhythmically consistent (same radius, same shadow depth, same spacing).

**Don't:**

- Mix photorealistic photography with painterly illustration in the same hero.
- Use pure white backgrounds or pure black text — always warm/cool-tinted neutrals.
- Use sharp rectangular buttons or cards.
- Overload a single screen with more than 2 accent hues beyond the base.
- Let UI chrome (nav, cards) compete visually with the illustration — chrome stays quiet and dark so illustration and CTAs pop.

## 9. Source Mapping

| File                                                   | Primary lesson                                                                                 |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `3d-forest-icon-card-nature-facts.jpeg`                | Dark card + glowing 3D render + pill tag + bullet body copy                                    |
| `fantasy-dashboard-ui-mountain-moon-widgets.jpeg`      | Glassmorphism widgets over an atmospheric illustrated backdrop                                 |
| `fantasy-forest-landing-page-purple-illustration.jpeg` | Full-bleed narrative illustration hero, warm-glow-on-purple contrast, floating card grid below |
| `kamui-japanese-pagoda-landing-page-pastel.jpeg`       | Oversized display type over a soft pastel painterly scene, minimal chrome                      |
| `nature-landing-page-green-leaf-photography.jpeg`      | Earthy photography + geometric color-block sections + icon feature cards                       |
| `studio-landing-page-purple-3d-illustration.jpeg`      | Glowing isometric 3D objects, gradient pill CTAs, dark card grid                               |
| `travel-landing-page-japan-mountain-illustration.jpeg` | Oversized headline typography, sunset-gradient painterly landscape, minimal outline CTA        |
