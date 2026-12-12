# DANIL.DEV — Design system

## Art direction
Editorial portfolio with a warm paper-like canvas, deep forest green, restrained burgundy accents, expressive serif italics and a compact mono label system. The page is a service presentation, not a CV. Layout favors large type, quiet rules, generous whitespace and real project context.

## Colour palette

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F4F1E9` | Main background |
| `--paper-2` | `#EBE7DD` | Alternate section background |
| `--ink` | `#202A23` | Primary text |
| `--muted` | `#73766E` | Secondary text |
| `--green` | `#173F31` | Primary actions / dark section |
| `--green-2` | `#285A46` | Hover state |
| `--wine` | `#783E4B` | Accent / editorial emphasis |
| `--line` | `rgba(32,42,35,.18)` | Dividers and outlines |

## Typography
- Display / headings: Manrope 600–800, tight tracking; Playfair Display italic for selected emphasis.
- Body: Manrope 400–600.
- Metadata / labels: DM Mono 400–500, uppercase, 8–10px, letter spacing 0.07–0.12em.
- Body copy target: 11–16px depending on viewport; comfortable line-height 1.7–1.95.

## Grid and layout
- Main container: max-width 1240px.
- Desktop gutter: 48px; tablet 32px; mobile 20px (16px below 370px).
- Desktop hero: 1.1fr / 0.9fr two-column composition.
- Project pair: two equal columns; collapses to one column on small screens.
- Services: 70px index / flexible copy / 35px action column.

## Spacing scale
Use a 4px base rhythm. Common values: 4, 8, 12, 16, 20, 24, 28, 35, 45, 55, 64, 78, 94, 105, 132px. Section padding: 132px desktop, 105px tablet, 78px mobile.

## Components
- Header: sticky translucent paper surface, wordmark, anchor navigation and mobile disclosure menu.
- Buttons: rectangular, high-contrast, text-first; arrow aligned to the trailing edge.
- Section heading: kicker + large two-line display + short explanatory paragraph.
- Service row: index, title / description and directional arrow separated by fine rules.
- Project card: image, project metadata, explicit status, concise scope, technology tags and source/demo links.
- Status labels: green for implemented work; burgundy for concepts.
- Contact panel: full-width burgundy field, large display message and one primary CTA.

## Button states
- Primary: forest green background, paper text.
- Hover: lighter green + subtle 3px upward movement.
- Light: paper background on burgundy panel, forest text.
- Keyboard: visible browser focus outline (3px wine outline with 3px offset).
- Links: underline or divider rule; color change on hover.

## Motion
- Use short transitions (200–250ms) for controls and image zoom (800ms) only for hover.
- Reveal content with IntersectionObserver and small 18px translate; no content is hidden if observer is unavailable.
- Respect `prefers-reduced-motion: reduce`; disable smooth scrolling and non-essential transitions.

## Responsive breakpoints
- Wide desktop: 1051px and above.
- Tablet: 801–1050px.
- Compact tablet: 561–800px (mobile navigation, compressed hero).
- Mobile: 371–560px (single-column hero and projects).
- Small mobile: 370px and below.

## Accessibility
- Semantic landmarks and heading hierarchy.
- Skip link, keyboard-operable mobile menu, Escape-to-close, `aria-expanded`, descriptive image alt text.
- Native anchor links and visible focus treatment.
- Reduced-motion support and sufficient contrast for primary text / controls.
