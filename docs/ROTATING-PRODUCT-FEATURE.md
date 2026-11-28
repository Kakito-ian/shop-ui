# Rotating Product Feature

## Purpose

The rotating product feature is a scroll-driven, full-screen product and tasting-profile carousel. A fixed stage stays in view while the visitor scrolls through a tall track. The product image rotates and transitions between slides, the background colour blends, the circular selector advances, and the product copy changes. Scroll snapping settles the stage on a profile.

In this storefront the feature is presented as **“Find your flavour”** for Afus Coffee. The component is reusable: its content comes from a `slides` array rather than being embedded in the animation logic.

## Where it lives

| Concern | Project file | Responsibility |
| --- | --- | --- |
| Page integration and sample data | `artifacts/afus-coffee-storefront/src/App.tsx` | Defines tasting profile content and mounts the feature after the origin story. |
| Feature structure, state and interactions | `artifacts/afus-coffee-storefront/src/components/rotating-flavor-slider.tsx` | React component, slide model, ScrollTrigger setup, scroll mapping, keyboard/touch input, and accessible controls. |
| Feature presentation | `artifacts/afus-coffee-storefront/src/components/rotating-flavor-slider.css` | Layout, typography, ring/image styling, responsive breakpoints, and reduced-motion styling. |
| Feature imagery | `artifacts/afus-coffee-storefront/public/coffee-ritual.jpg` | Image used by the current sample profiles. |

The project is a React + TypeScript + Vite workspace and already uses Tailwind tooling, but this feature’s styling is authored in a dedicated CSS file. It does not depend on a shadcn `components/ui` installation. Its actual import is `@/components/rotating-flavor-slider`.

## Visual and content structure

The feature is built from these layers, from outermost to innermost:

1. **Scroll track (`.rfs-track`)** — reserves enough document height for the stage to remain sticky across all profiles.
2. **Sticky stage (`.rfs-root`)** — viewport-sized region with the interpolated profile colour and carousel semantics.
3. **Shade (`.rfs-shade`)** — subtle gradient overlay for depth and legibility.
4. **Origin header (`.rfs-origin`)** — current origin and profile badge, e.g. “Yirgacheffe · Ethiopia”.
5. **Copy (`.rfs-copy`)** — stacked profile copy layers: ordinal eyebrow, title, and tasting description. Opacity and small vertical movement indicate the active profile.
6. **Product wheel (`.rfs-wheel-position`, `.rfs-wheel`)** — circular, cropped product/ritual image at the lower centre. Images crossfade as the visitor progresses.
7. **Circular selector (`.rfs-ring`)** — SVG circle, curved profile names, and a marker dot. Selecting a name scrolls to its corresponding profile.
8. **Previous/next controls (`.rfs-nav`)** — bottom-corner buttons navigate one profile at a time.
9. **Live announcement (`.rfs-sr`)** — screen-reader status announces the selected profile and its position.

## Data model and configuration

Each `FlavorSlide` in the current storefront provides:

| Field | Meaning |
| --- | --- |
| `name` | Short ring label, also used as the React key. |
| `title` | Main profile heading. |
| `description` | Supporting tasting copy. |
| `image` | Image URL for the circular visual. |
| `alt` | Accessible description for the currently active image. |
| `color` | Background colour for this profile; adjacent colours are interpolated. |
| `origin` | Origin line shown above the heading. |
| `badge` | Compact profile identifier shown alongside the origin. |

The current data set has three sample profiles: Citrus + Jasmine, Caramel + Toffee, and Berry + Cacao. All currently reuse `/coffee-ritual.jpg`, so distinct product images can be supplied per slide when available.

Component options are `slides`, optional `id`, `turn` (degrees of rotation per slide), `scrollPerSlide` (track length per slide relative to stage height), `height`, `className`, and `onChange(index)`. Defaults are `turn = 42`, `scrollPerSlide = 0.82`, and `height = '100svh'`.

## Interaction and implementation flow

1. React renders one copy layer, image, and curved ring label per profile. Only the active layer is exposed as active content; inactive copy and images are hidden from assistive technology.
2. `useGSAP` installs a GSAP `ScrollTrigger` for the track. Progress from 0 to 1 is mapped to a continuous profile position from `0` to `count - 1`.
3. On scroll updates, `apply()` writes styles directly to the relevant DOM nodes: background colour, image opacity, wheel rotation, marker position, copy opacity/offset, and profile-label emphasis.
4. The active state changes at the nearest integer profile position. React updates the header and live announcement, and the optional `onChange` callback fires only when that integer changes.
5. ScrollTrigger snaps to equal profile intervals after scrolling pauses. Prev/next buttons, ring labels, and left/right arrow keys call `goTo()`, which calculates the corresponding scroll offset; the scroll position remains the single source driving visual state.
6. Touch horizontal swipes move one profile when horizontal movement exceeds 55px and is at least 1.3 times the vertical movement. Normal vertical scrolling remains available (`touch-action: pan-y`).
7. The `prefers-reduced-motion` media query disables rotation and snap and makes programmatic navigation immediate. The listener is updated if the preference changes while mounted.
8. On cleanup, the component removes the media-query listener, reverts GSAP-managed effects, and kills the ScrollTrigger.

Small helpers (`clamp`, `ringAngles`, `scrollFor`, and `ringOffset`) keep progress and navigation calculations bounded and predictable. Image `loading` and `fetchPriority` are set so the first slide loads eagerly and later slides can load lazily.

## Design and responsive behavior

- The stage uses a circular product image placed partly below the viewport, with profile names arranged along an SVG path around it.
- Colour, image, copy, and marker all respond to the same scroll position to make the change feel continuous rather than like a sequence of unrelated card swaps.
- Typography uses storefront theme variables (`--font-serif`, `--font-sans`, `--font-mono`) and fluid `clamp()` sizing.
- Tablet, narrow-screen, very small-screen, and short-landscape rules adjust the wheel position, copy size, navigation controls, and description visibility.
- Safe-area insets are applied to controls on mobile devices.
- Focus-visible outlines and button labels provide keyboard feedback. The ring labels expose pressed state and support Enter/Space.

## Integration

`App.tsx` creates the typed `flavorSlides` data and renders:

```tsx
<RotatingFlavorSlider
  id="flavour"
  slides={flavorSlides}
  className="afus-flavor-slider"
/>
```

The header navigation links to `#flavour`; the origin-story section also links to the same destination. The `afus-flavor-slider` class lets page-level styling scope changes to this instance.

The storefront package includes `gsap`, `@gsap/react`, and `lucide-react`. The component registers `ScrollTrigger` and `useGSAP`; Lucide supplies the navigation arrows.

## Extension notes

- Supply one useful `alt` text per distinct product image; the component gives inactive images an empty alt and marks them hidden.
- Keep slide names unique because they are used as React keys. Keep colors valid CSS colors accepted by GSAP interpolation.
- If profile count changes dynamically, keep the `slides` reference stable when content has not changed so the animation effect does not reinstall unnecessarily.
- The SVG selector is intentionally a ring of selectable profile names, not a conventional horizontal thumbnail strip.
- The `attached_assets/rotate-product-hero_1795598887165.ts` file contains the original generic component reference. The storefront implementation adds coffee-specific origin/badge content, custom styling, touch navigation, responsive refinements, and explicit loading priorities.
