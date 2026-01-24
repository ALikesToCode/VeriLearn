# Hero Responsive Typography Design

## Goal
Ensure the landing hero scales typography and CTA sizing with the viewport so the headline, body copy, and buttons fit on short or narrow screens without introducing scroll or layout shifts.

## Constraints
- Scope limited to the landing hero only.
- Preserve existing retro-futuristic styling and animations.
- Avoid global typography changes.

## Approach
Introduce a hero-scoped CSS class that defines responsive sizing variables using `clamp()` with `vw` and `vh`. Apply those variables to the hero headline, body copy, and CTA buttons using Tailwind arbitrary values. This keeps the existing look while ensuring the hero content scales down on constrained viewports.

## CSS Variables
Add a `.hero-scale` class in `app/globals.css` with the following properties:
- `--hero-h1-size` for headline size
- `--hero-body-size` for body copy
- `--hero-cta-text`, `--hero-cta-height`, `--hero-cta-x`, `--hero-cta-y` for CTA sizing
- `--hero-section-pad`, `--hero-grid-gap`, `--hero-stack-gap` for layout spacing
- `--hero-tag-size`, `--hero-tag-gap`, `--hero-pill-x`, `--hero-pill-y` for secondary labels

## Component Changes
Update `components/features/Hero.tsx` to:
- Add the `hero-scale` class to the hero section.
- Replace fixed `text-*`, `gap-*`, `px-*`, and `py-*` sizes with variable-driven values.
- Keep the existing layout-reserving headline structure intact.

## Testing
Add a render test that verifies the hero section uses the scaling class and that headline/body/CTA elements include the variable-based sizing utilities.
