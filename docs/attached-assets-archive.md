# Attached Assets Archive

> Consolidated from `attached_assets/` on 2026-11-26. These documents were produced during the
> AI-assisted integration of the RotatingFlavorSlider (and spec'd SneakerProductHero) into the
> Afus coffee storefront. The implemented code lives in `artifacts/afus-coffee-storefront/src/components/`.
> SneakerProductHero was spec'd but never integrated — its docs are kept here for reference.


---

## Archived from: `attached_assets/attached_assets/HERO-SECTION.md`

# Hero Section — Design & UI Structure

The hero is a scroll-driven product slider (`RotatingFlavorSlider`) that fills the first viewport and pins while the user scrolls through four coffee flavors. It combines a rotating product wheel, crossfading headline copy, ambient decorations, a flavor-name ring, and a cream bottom bar — all driven by a single scroll progress value.

## Component tree

```
RotatingFlavorSlider (.rfs-track → .rfs-root, height: 100svh, position: sticky)
├── .rfs-shade                  dark gradient overlay (top/bottom)
└── .rfs-stage                  container-type: size; all units via --u
    ├── .rfs-decor-left/right   per-slide corner garnish images (beans/croissant)
    ├── .rfs-copy               stacked headline block (grid-area overlap)
    │   └── .rfs-copy-item ×4   eyebrow "01 / TASTING PROFILE", title, description
    ├── .rfs-wheel-position     anchor point at ~78% stage height (.cc-hero override)
    │   ├── .rfs-wheel          circular masked product photo (50u diameter)
    │   │   └── .rfs-photo ×4   stacked Unsplash images, opacity crossfade + rotate
    │   └── .rfs-ring           SVG flavor-name ring (58u in hero)
    │       ├── circle/line     faint guide circle + rotating dot marker
    │       └── .rfs-ring-label ×4  flavor names on textPath, clickable
    ├── children (coffee-hero.tsx)
    │   ├── .cc-watermark       giant rotated "COFFEE" rows, opacity .07
    │   ├── .cc-hero-word       34vw "Coffee" display word, scroll-linked drift
    │   ├── .cc-hero-vignette   radial darkening, scroll-linked opacity
    │   └── SiteNavbar          logo, links, cart, order button (z-50)
    ├── renderNav → HeroBottomBar (.cc-hero-bar, z-30)
    │   ├── cream SVG curve     rises ~90px above the bar
    │   └── .cc-hero-bar-inner  blurb · Prev/Next · Order Now · stats (desktop)
    └── .rfs-sr                 screen-reader slide announcement
```

## Layering (back → front)

1. Slide `backgroundColor` on `.rfs-root` (crossfades coral → coral per flavor)
2. `.cc-watermark`, `.cc-hero-word` (z −1, behind stage content)
3. `.rfs-decor` images, `.rfs-ring` (z 1)
4. `.rfs-copy` (z 1, text-shadow for legibility)
5. `.rfs-wheel` + `.rfs-photo` (auto z, under vignette)
6. `.cc-hero-vignette` (z 0)
7. `.rfs-shade`, `.rfs-origin` (removed in hero), `.rfs-nav` / `.cc-hero-bar` (z 3/30)
8. `SiteNavbar` (z 50)

## Scroll behavior

- `.rfs-track` is `100svh × (1 + (count−1) × scrollPerSlide)` tall; `.rfs-root` is `position: sticky; top: 0`.
- `ScrollTrigger` is scoped to the track only: `start: "top top"`, `end: "bottom bottom"`. Other page sections are unaffected.
- Hero config: `scrollPerSlide={0.8}`, `dwell={0.5}` → ~3.4 viewport heights total.

### Dwell scroll-map (`buildScrollMap`)

Raw scroll progress is remapped through alternating **hold** and **move** segments:

- Each inter-slide gap = `dwell` hold + `(1 − dwell)` eased move (`smootherstep`).
- Trailing hold on the last slide; first slide holds from load.
- `snapTo` targets the center of each hold zone — releasing mid-transition eases to the nearest flavor's rest position.
- Result: ~57% of hero scroll is "rest", ~43% is motion — scroll, settle, scroll, change.

## Per-slide synchronized elements

All driven by one `position` value (0 → 3):

| Element | Behavior |
|---|---|
| `.rfs-photo` | opacity crossfade between adjacent images; whole wheel rotates `position × turn` (42°) |
| `.rfs-copy-item` | opacity fade + `translateY(∓12px)` slide; hidden beyond 0.7 distance |
| `.rfs-decor` | fades/slides/rotates in from edges per slide |
| `.rfs-ring-label` | opacity 0.62→1 by proximity; dot rotates to active label |
| `backgroundColor` | `gsap.utils.interpolate` between slide colors |
| `--rfs-p` CSS var | drives `.cc-hero-word` drift/rotate, `.cc-watermark` rotate/translate, vignette opacity |

## Hero-specific overrides (`index.css`)

- `.cc-hero .rfs-wheel-position { top: calc(100% - 22cqh) }` — lifts wheel to ~78% height so the product shows **above** the cream bottom bar (reference design parks it below the fold, which the bar would cover). `cqh` used because `--u` collapses on narrow screens.
- `.cc-hero .rfs-wheel` 50u, `.cc-hero .rfs-ring` 58u — shrunk so ring labels clear the headline copy.
- `.cc-hero-bar` — cream SVG curve + inner bar (blurb, Prev/Next, Order Now, stats); stats hidden <768px to keep the bar short.
- Fonts: Oswald (display) / Mina (body) via `.cc-hero` rules.

## Props API

| Prop | Default | Purpose |
|---|---|---|
| `slides` | — | `FlavorSlide[]`: name, title, description, image, alt, color, decor |
| `scrollPerSlide` | 0.82 | viewport heights of scroll per slide gap |
| `dwell` | 0 | fraction of each gap spent holding still (0 = linear scrub) |
| `height` | `100svh` | sticky viewport height |
| `turn` | 42 | wheel rotation degrees across full range |
| `renderNav` | prev/next buttons | custom bottom UI (`HeroBottomBar`) |
| `children` | — | extra absolute layers (watermark, word, vignette, navbar) |
| `onChange` | — | fired when active slide index changes |

## Accessibility & motion

- `prefers-reduced-motion`: disables wheel rotation, copy/decor transforms, and ScrollTrigger snap; `goTo` uses `behavior: 'instant'`.
- Keyboard: ArrowLeft/Right, Home/End on the focused slider; ring labels are `role="button"`.
- Touch swipe (>55px horizontal) advances/retreats one slide.
- `.rfs-sr` live region announces "N of 4: title".


---

## Archived from: `attached_assets/attached_assets/DEV-ROADMAP-SANDBOX-AND-INTEGRATION_1795598887159.md`

# Smart Phased Roadmap: Product UI Sandbox, Stabilization & Coffee E-Commerce Integration

> **Document Type:** Architecture & Implementation Strategy Roadmap  
> **Target Scope:** Rotating Flavor Slider (`rotate-product`) & Product Hero (`product-build` / sneaker hero adaptation)  
> **Goal:** Establish an isolated dev sandbox to stabilize, optimize, and iteratively customize the components before fully integrating them into the Afus Coffee Shop e-commerce storefront.

---

## 1. Executive Summary & Strategy

To avoid breaking active storefront code or prematurely forcing unverified components into production templates, we follow an **Isolated Sandbox-First Architecture**:

```
Phase 1: Isolated Sandbox & Code Stabilization
   ├── Setup isolated preview route (/sandbox/product-showcase)
   ├── Fix JSX compile errors & install missing dependencies (@gsap/react)
   └── Establish clean base components with strict types & telemetry
            │
            ▼
Phase 2: Progressive Refinement & Responsive Polish
   ├── Mobile/Tablet breakpoint implementation (640px, 768px, 1024px)
   ├── Dynamic GPU layer management (cleanup will-change)
   ├── Accessibility (focus trap, ARIA announcements, keyboard navigation)
   └── [USER CHECKPOINT 1]: Review responsive ergonomics & interaction feel
            │
            ▼
Phase 3: Domain Customization (Coffee Shop Identity & Assets)
   ├── Transform Sneaker hero -> Afus Signature Coffee Hero
   │     • Sizes -> Bag Weights (250g, 500g, 1kg) / Grind Options (Whole Bean, Espresso, Filter)
   │     • Colorways -> Roast Profiles (Light, Medium, Dark Roast)
   │     • Details -> Origin, Altitude, Process, Cupping Score, Flavor Notes
   ├── Transform Rotating Flavor Slider -> Coffee Roast & Flavor Ring
   │     • Arced ring displays flavor profiles: Citrus & Jasmine, Caramel & Toffee, Berry & Dark Chocolate
   └── [USER CHECKPOINT 2]: Review visual assets, typography, copy, and palette
            │
            ▼
Phase 4: Storefront & Medusa E-Commerce Integration
   ├── Connect to Medusa Storefront cart state & hooks
   ├── Link variants, inventory, and dynamic pricing
   └── Integrate into product detail template (`/products/[handle]`) or home feature hero
```

---

## 2. Phase 1: Isolated Sandbox & Code Stabilization

### 1.1 Sandbox Environment Setup
We will establish an isolated route inside `apps/storefront/src/app/[countryCode]/(main)/sandbox/product-showcase/page.tsx` (or a standalone dev route) so you can view, test, and tweak components live in the browser without impacting existing storefront routes.

- **Component Sandbox Directory:** `apps/storefront/src/components/sandbox/`
  - `coffee-flavor-slider.tsx` (stabilized slider)
  - `coffee-product-hero.tsx` (stabilized interactive hero)
  - `sandbox-controls.tsx` (live debug controls: toggle breakpoints, switch mock data, simulate slow devices)

### 1.2 Code Cleanups & Zero-Defect Baseline
- **Fix Syntax Corruption:** Strip corrupt JSX attributes present in `rotate-product.ts` (`data - dir`, `aria - live`, etc.) by starting from clean sources.
- **Dependency Integration:** Install `@gsap/react` alongside `gsap` for React 18/19 compatibility and Strict Mode lifecycle safety.
- **Replace Inline Styles:** Transition inline `<style>` injections to standard Tailwind CSS and CSS modules to prevent style collision and hydration mismatches.

---

## 3. Phase 2: Progressive Refinement & Optimization

### 2.1 Responsiveness Matrix
| Viewport | Width | Layout Behavior | Key Fix |
|---|---|---|---|
| **Mobile Portrait** | `< 640px` | Single-column stacked; sticky preview pinned; touch gesture scrub enabled. | Prevent SVG text overflow; adjust ring radius and path offset. |
| **Tablet / Fold** | `640px - 1024px` | Hybrid 2-column or constrained center; scaled SVG arc coordinates. | Add intermediate breakpoint (was completely missing in original code). |
| **Desktop / Wide** | `> 1024px` | Full interactive split view with sticky GSAP ScrollTrigger timeline. | Dynamic padding and viewport-relative scaling (`cqw` / `vh`). |

### 2.2 Performance & GPU Memory
- Dynamic `will-change: transform` management: activate only when user begins scrolling or dragging; remove upon settle to free mobile VRAM.
- Image lazy loading & priority preloading: preload active slide + adjacent slides; lazy-load secondary modal gallery views.

### 2.3 Accessibility (WCAG 2.2 AA)
- Focus trap inside the expanded modal/lightbox gallery.
- Screen reader live announcements via `aria-live="polite"` when selecting variants or changing slides.
- Keyboard navigation: Arrow keys (`Left`/`Right` or `Up`/`Down`) to rotate slides and switch grind options.

---

## 4. Phase 3: Coffee Shop Adaptation (Afus Domain Design)

Transform the generalized/sneaker template concepts into dedicated coffee e-commerce components:

### 4.1 "Sneaker Hero" -> **Afus Signature Coffee Hero**
```
Original Sneaker Concept             Afus Coffee Shop Adaptation
───────────────────────────────      ────────────────────────────────────────
Shoe Rotation / Colorways       ──►  Coffee Bag Pack 3D/Angle Views + Roast Spectrum
Shoe Sizes (US 8, 9, 10...)     ──►  Grind Type (Whole Bean, Coarse, Filter, Fine, Espresso)
                                     Bag Weight (250g, 500g, 1000g)
Shoe Specs                      ──►  Origin, Elevation (masl), Harvest, Processing (Washed/Natural)
Buy / Cart Panel                ──►  One-time Purchase vs. Coffee Club Subscription Toggle
Floating Toast                  ──►  "Added Ethiopian Yirgacheffe (250g, Whole Bean) to Cart"
```

### 4.2 "Rotating Flavor Slider" -> **Roast & Origin Flavor Wheel**
- **Circular Arc Navigation:** Displays tasting notes (e.g., *Floral Jasmine*, *Bergamot*, *Honeyed Peach*, *Dark Cacao*).
- **Background Atmosphere:** Smooth ambient color transition matching the roast profile (Light Roast: warm sand/gold; Medium: terracotta/amber; Dark Roast: espresso/deep charcoal).
- **Corner Garnish:** Swapped from generic garnishes to coffee-specific elements: origin coordinates, tasting rating badge, SCA cupping score (e.g., `88.5 PTS`).

---

## 5. Phase 4: Medusa Storefront Integration

Once stabilized and styled in the sandbox:
1. **Medusa Cart Hooks:** Wire the Add to Cart button to Medusa's `useCart` / line item mutation with selected variant ID.
2. **Dynamic Product Data:** Replace static mock data with Medusa's `PricedProduct` / `ProductVariant` payload (fetching thumbnails, options, metadata).
3. **Template Rollout:** Mount into `apps/storefront/src/modules/products/templates/` or as a feature showcase on the homepage.

---

## 6. Collaboration & Review Checkpoints

This roadmap requires user checkpoints before locking in design directions:

### Checkpoint A: Sandbox & Stabilization Review (Phase 1)
- Verify the components compile without errors and render smoothly in the sandbox route.
- Confirm animation responsiveness on desktop and mobile.

### Checkpoint B: Coffee Design & Asset Review (Phase 2 & 3)
- **Design Review:** User reviews and provides feedback on:
  - Coffee bag photography / pack renders (transparent PNGs or high-res WebP).
  - Roast color schemes and typography (Afus brand fonts vs. default sans).
  - Selected coffee attributes (e.g., origin, tasting notes, roast meter layout).

### Checkpoint C: Final Storefront Hand-off (Phase 4)
- Verification of Medusa cart interaction and mobile checkout readiness.



---

## Archived from: `attached_assets/attached_assets/REVIEW-ANALYSIS_1795598887164.md`

# Product UI Component Review & Analysis

> **Date:** November 24, 2026  
> **Scope:** `RotatingFlavorSlider` (rotate-product.ts) + `SneakerProductHero` (components.ts)  
> **Framework:** React 18+ / Next.js (shadcn project structure)  
> **Animation:** GSAP 3.x + ScrollTrigger  
> **Styling:** Inline CSS strings (not Tailwind)

---

## Table of Contents

1. [Component Overview](#1-component-overview)
2. [Architecture Analysis](#2-architecture-analysis)
3. [Issues & Bugs Found](#3-issues--bugs-found)
4. [Responsiveness Review](#4-responsiveness-review)
5. [UI/UX Optimization Review](#5-uiux-optimization-review)
6. [Performance Analysis](#6-performance-analysis)
7. [Accessibility Audit](#7-accessibility-audit)
8. [Best Practices Comparison](#8-best-practices-comparison)
9. [Repair Priority Matrix](#9-repair-priority-matrix)

---

## 1. Component Overview

### 1.1 RotatingFlavorSlider (`rotate-product.ts`)

A scroll-driven rotating product slider featuring:
- **Scroll-pinned stage** — section sticks while scrolling scrubs position
- **Rotating circular product photo** — turns on scroll
- **Curved SVG text ring** — flavour names arc on a circle path
- **Background colour blending** — interpolates between slide colours
- **Corner garnish decorations** — fade/rotate on transitions
- **Snap-to-slide** — eases to nearest slide on scroll stop

### 1.2 SneakerProductHero (`components.ts`)

A full product detail hero section with:
- **Multi-colourway swatch system** — shoe swaps with vertical lift animation
- **Background typography** — giant colour name behind shoe
- **3D tilt on pointer move** — shoe leans toward cursor
- **Light sheen sweep** — band of light crosses shoe on colour change
- **Magnifying loupe** — hold mouse on shoe for zoom
- **Gallery viewer** — lightbox with keyboard navigation
- **Add to cart** — spinner → checkmark → toast flow
- **Like button** — heart burst particles animation
- **Price/rating rolling numbers** — GSAP-driven counter animations
- **Stock tracking** — per-size, per-colour availability

---

## 2. Architecture Analysis

### 2.1 Strengths ✅

| Aspect | Details |
|--------|---------|
| **Type Safety** | Full TypeScript with well-documented JSDoc on every type |
| **Self-Contained** | Both components ship their own CSS — zero external dependencies beyond GSAP |
| **Reduced Motion** | Both respect `prefers-reduced-motion` media query |
| **Accessibility** | ARIA roles (`carousel`, `button`), `aria-live` regions, `aria-pressed` states, keyboard navigation |
| **Scroll Math** | Clean utility functions (`clamp`, `ringAngles`, `pathOffset`, `lerpAt`, `photoOpacity`) are exported and testable |
| **Ref-Based Animation** | Animations mutate DOM directly via refs, bypassing React reconciliation for 60fps |
| **SVG Text Path** | Curved ring text uses `<textPath>` with dynamic `startOffset` — proper SVG technique |

### 2.2 Structural Concerns ⚠️

| Concern | Severity | File |
|---------|----------|------|
| **Monolithic component** — `SneakerProductHero` is 1100+ lines in a single file | 🔴 High | components.ts |
| **Inline CSS as string** — 180+ lines of CSS concatenated into a `<style>` tag | 🟡 Medium | Both files |
| **No `useGSAP` hook** — uses raw `useEffect` instead of `@gsap/react` | 🟡 Medium | Both files |
| **Excessive refs** — SneakerProductHero has 24 `useRef` calls | 🟡 Medium | components.ts |
| **No code splitting** — gallery viewer is bundled with the hero, not lazy-loaded | 🟡 Medium | components.ts |
| **Mixed formatting** — rotate-product.ts has inconsistent indentation (spaces introduced by copy/paste) | 🟠 Low | rotate-product.ts |

---

## 3. Issues & Bugs Found

### 3.1 Critical Bugs 🔴

#### Bug 1: JSX Syntax Corruption in `rotate-product.ts`
**Location:** Lines 123-128, 248-351  
The file has corrupted JSX with broken attribute spacing:
```tsx
// BROKEN (spaces inside attributes)
<svg width= "40%" height = "40%" viewBox = "0 0 16 16" fill = "none" aria - hidden="true"
// CORRECT (from rotate-product-hero.ts)
<svg width="40%" height="40%" viewBox="0 0 16 16" fill="none" aria-hidden="true"
```
This will **fail to compile** — `aria - hidden` is not valid JSX. The entire JSX return block (lines 247-352) has this corruption pattern.

#### Bug 2: `data-` Attributes Broken
**Location:** Lines 270, 274, 342, 345  
```tsx
// BROKEN
data - side="l"
data - dir="prev"
// CORRECT  
data-side="l"
data-dir="prev"
```

#### Bug 3: `aria-` Attributes Broken
**Location:** Lines 255-256, 284, 299, 323-324  
```tsx
// BROKEN
aria - roledescription="carousel"
aria - label="Flavours"
// CORRECT
aria-roledescription="carousel"
aria-label="Flavours"
```

### 3.2 Significant Issues 🟡

#### Issue 1: Missing `scrollPerSlide` in Effect Dependencies
**Location:** rotate-product.ts, Line 227  
```tsx
// CURRENT - scrollPerSlide is used in track height calc but NOT in the effect deps
}, [n, slides, angles, turn])
// Should include scrollPerSlide if it affects the scroll behavior
```

#### Issue 2: `useEffect` for Layout Mutations (SneakerProductHero)
**Location:** components.ts, Lines 273-277, 594-597  
Using `useLayoutEffect` correctly for initial visibility setup but `useEffect` for float animation — if the float starts before paint, it can cause a flash. The float effect at line 280 should also be `useLayoutEffect`.

#### Issue 3: Memory Leak Risk — Timer IDs Not Cleared on Remount
**Location:** components.ts, Line 229  
```tsx
const cartTimers = React.useRef([] as number[])
```
Timer array grows without being reset between cart actions. If `addToCart` is called multiple times rapidly, stale timeouts accumulate.

#### Issue 4: `will-change` Never Cleared
**Location:** rotate-product.ts, Lines 98, 107, 109  
CSS declares `will-change: opacity, transform` on `.rfs-txt`, `.rfs-cake`, and `.rfs-decor` permanently. These are **never removed** after animation completes, causing persistent GPU layer promotion and VRAM consumption.

#### Issue 5: Base64 Images in Demo Data
**Location:** rotate-product-hero.ts, usage.tsx  
The demo data embeds massive base64-encoded WebP images directly in the source files — the hero file alone is 200KB+. This should use URL references or external assets.

### 3.3 Minor Issues 🟠

| # | Issue | Location |
|---|-------|----------|
| 1 | `scrollPerSlide` prop is defined but only used for track height calculation, not passed to ScrollTrigger | rotate-product.ts:33 |
| 2 | CSS uses `clip: rect(0 0 0 0)` (deprecated) instead of `clip-path: inset(50%)` for `.rfs-sr` | rotate-product.ts:119 |
| 3 | `onKey` handler doesn't support Home/End keys for first/last slide navigation | rotate-product.ts:237-242 |
| 4 | Gallery viewer doesn't trap focus — Tab can escape the modal | components.ts:576-585 |
| 5 | Loupe doesn't work with touch events at all — `onStageDown` returns early for touch | components.ts:533 |
| 6 | Star rating SVGs render 10 `<path>` elements per rating display (5 empty + 5 filled) | components.ts:181-196 |

---

## 4. Responsiveness Review

### 4.1 RotatingFlavorSlider

| Viewport | Status | Notes |
|----------|--------|-------|
| **Desktop (1024px+)** | ✅ Works | `--u: min(1cqw, 1.7cqh)` scales proportionally |
| **Tablet (641-1023px)** | ⚠️ Gap | No specific tablet breakpoint — falls into desktop sizing |
| **Mobile (≤640px)** | ✅ Partial | `@container (max-width:640px)` adjusts `--u`, wheel position, and copy position |

**Missing Tablet Breakpoint:**
```css
/* CURRENT: Only desktop and mobile */
@container (max-width:640px) { ... }

/* NEEDED: Tablet intermediate */
@container (min-width:641px) and (max-width:1023px) {
  .rfs-stage { --u: min(1.1cqw, 1.5cqh) }
  .rfs-stage .rfs-wheel { top: 85% }
  .rfs-stage .rfs-copy { top: calc(var(--u) * 10) }
}
```

**Additional Mobile Issues:**
- Ring text at `font-size: 3.9px` SVG units becomes unreadable on small phones
- Navigation buttons at `bottom: calc(var(--u) * 2.4)` can overlap device safe areas
- No `safe-area-inset-bottom` padding for notched devices
- Scroll snap on mobile can fight with native scroll momentum

### 4.2 SneakerProductHero

| Viewport | Status | Notes |
|----------|--------|-------|
| **Desktop (761px+)** | ✅ Works | 3-column grid: info / stage / buy |
| **Tablet** | ⚠️ Gap | No intermediate layout — jumps from 3-col to 1-col |
| **Mobile (≤760px)** | ✅ Works | `@container (max-width:760px)` stacks to single column |

**Missing Tablet Layout:**
```css
/* NEEDED: 2-column tablet layout */
@container (min-width:761px) and (max-width:1100px) {
  .snp-body {
    grid-template-columns: 1fr 1fr;
    padding: 3cqw 5cqw;
  }
  .snp-info { grid-column: 1 / -1 }
  .snp-stage { min-height: 45cqw }
  .snp-buy { padding-top: 2cqw }
}
```

**Mobile-Specific Issues:**
- Loupe zoom is completely disabled on touch devices — no equivalent pinch-to-zoom
- Gallery viewer padding drops to only 12px — close button may be hidden under notch
- Swatch buttons at `max(30px, 3.1cqw)` could be smaller than Apple's 44×44pt touch target minimum
- Toast notification at `bottom: 20px` can overlap iOS home indicator

---

## 5. UI/UX Optimization Review

### 5.1 Animation Timing

| Animation | Current Duration | Recommended | Notes |
|-----------|-----------------|-------------|-------|
| Colour swap shoe exit | 0.45s | 0.35s | Feels slightly sluggish |
| Colour swap shoe enter | 0.7s (back.out) | 0.6s | Good bounce, could be snappier |
| Background colour fade | 0.8s CSS transition | 0.6s | Noticeable lag when swiping fast |
| Light sheen sweep | 1.2s | 1.0s | Slight attention drag |
| Cart spinner | 0.65s forced wait | 0.4s | Users perceive as artificial delay |
| Toast show/hide | 0.45s / 3s / 0.35s | 0.3s / 2.5s / 0.25s | Toast stays too long |
| Scroll snap duration | 0.25-0.7s | 0.2-0.5s | Could feel more responsive |

### 5.2 UX Gaps

1. **No swipe/drag on mobile** — RotatingFlavorSlider relies entirely on scroll, which on mobile requires precise vertical scrolling in a pinned section. Consider adding touch-drag horizontal gesture.
2. **No loading states** — Neither component handles image loading failures or shows skeleton states.
3. **Cart has no "undo"** — The "Added" state auto-clears after 2.1s with no way to cancel.
4. **Like is not persisted** — State resets on remount (needs external state management hook).
5. **No quantity selector** — Add to cart always adds 1 unit.

---

## 6. Performance Analysis

### 6.1 GPU & Compositing

| Element | `will-change` | Issue |
|---------|--------------|-------|
| `.rfs-txt` | `opacity, transform` | Permanent — never cleared |
| `.rfs-cake` | `transform` | Permanent — never cleared |
| `.rfs-decor` | `opacity, transform` | Permanent — never cleared |
| `.snp-shoe` | None declared | GSAP uses `force3D` implicitly via transforms |
| `.snp-bg` | None | CSS `transition: opacity 0.8s` — browser may auto-promote |

**Recommendation:** Add `will-change` only during active scroll/interaction via GSAP's `onEnter`/`onLeave`, then clear with `clearProps: 'willChange'`.

### 6.2 Bundle Impact

| Component | CSS (minified est.) | JS (est.) | Total |
|-----------|-------------------|-----------|-------|
| RotatingFlavorSlider | ~2.4 KB | ~6 KB | ~8.4 KB |
| SneakerProductHero | ~5.2 KB | ~14 KB | ~19.2 KB |
| GSAP + ScrollTrigger | — | ~45 KB | ~45 KB |
| **Total** | **~7.6 KB** | **~65 KB** | **~72.6 KB** |

### 6.3 Render Performance Concerns

1. **Inline `<style>` tag** — Re-injects on every mount; should be extracted to CSS modules or moved outside the component
2. **All slide images rendered simultaneously** — Even hidden slides have `<img>` tags with `opacity: 0`; should use `loading="lazy"` or conditional rendering
3. **ScrollTrigger `onUpdate` fires on every pixel** — The `apply()` function runs a loop over all slides on every scroll frame; for 5+ slides this creates measurable overhead
4. **Background colour interpolation** — `gsap.utils.interpolate` is called per-frame in `apply()` — the mixer array is pre-built (good) but string-to-colour parsing still runs each frame

---

## 7. Accessibility Audit

### 7.1 RotatingFlavorSlider

| Check | Status | Details |
|-------|--------|---------|
| `aria-roledescription="carousel"` | ✅ | Proper carousel semantics |
| `aria-label="Flavours"` | ✅ | Section is labelled |
| `aria-live="polite"` | ✅ | Screen reader announces slide changes |
| Keyboard navigation (Arrow keys) | ✅ | Left/Right arrows supported |
| Ring text as `role="button"` | ✅ | Clickable names with aria-pressed |
| Focus management | ⚠️ | No focus trap — focus can tab out of slider |
| Colour contrast | ⚠️ | White text on dynamic colours — no contrast guarantee |
| Screen reader text | ⚠️ | No `aria-hidden` on decorative SVG ring elements |

### 7.2 SneakerProductHero

| Check | Status | Details |
|-------|--------|---------|
| Semantic HTML | ✅ | Uses `<section>`, `<h2>`, `<p>`, `<button>` |
| Gallery keyboard | ✅ | Escape/Arrow keys work in viewer |
| Focus return | ✅ | Focus returns to opener on gallery close |
| Focus trap in gallery | 🔴 | Missing — Tab escapes the modal overlay |
| Touch zoom alternative | 🔴 | No touch zoom; loupe is mouse-only |
| Toast announcements | ⚠️ | Toast is not in an `aria-live` region |
| Stock status | ✅ | Colour-coded dot + text; uses `data-tone` |
| Colour-only information | ⚠️ | Sold-out sizes rely partly on opacity (.35) — needs strikethrough or text |

---

## 8. Best Practices Comparison

### Industry Standard vs Current Implementation

| Practice | Industry Standard (2025) | Current Implementation | Gap |
|----------|------------------------|----------------------|-----|
| GSAP in React | `@gsap/react` `useGSAP` hook | Raw `useEffect` | Missing cleanup safety, scope isolation |
| Responsive breakpoints | `gsap.matchMedia()` for different device behaviors | CSS-only `@container` queries | No behavior changes per viewport |
| CSS approach | CSS Modules / Tailwind / CSS-in-JS | Inline string in `<style>` tag | No tree-shaking, IDE support, or scoping |
| Image loading | `loading="lazy"` + skeleton placeholders | All images loaded eagerly | LCP impacted |
| Component splitting | Hero, Gallery, Cart are separate components | Single monolithic 1100-line component | Hard to maintain and test |
| State management | External state (Zustand/Context) for cart/likes | Local `useState` only | State lost on unmount |
| `will-change` | Apply on interaction start, clear on complete | Permanent in CSS | VRAM leak |
| Touch gestures | Swipe/drag for mobile carousels | Scroll-only | Mobile UX degraded |

---

## 9. Repair Priority Matrix

| Priority | Category | Item | Effort |
|----------|----------|------|--------|
| 🔴 P0 | **Bug** | Fix JSX syntax corruption in rotate-product.ts | Low |
| 🔴 P0 | **A11y** | Add focus trap to gallery viewer modal | Medium |
| 🔴 P0 | **A11y** | Add `aria-live` to toast notifications | Low |
| 🟡 P1 | **Responsive** | Add tablet breakpoint to both components | Medium |
| 🟡 P1 | **Perf** | Clear `will-change` after animation completion | Low |
| 🟡 P1 | **Perf** | Add `loading="lazy"` to non-active slide images | Low |
| 🟡 P1 | **UX** | Add touch/swipe gesture support for mobile | High |
| 🟡 P1 | **DX** | Migrate to `@gsap/react` `useGSAP` hook | Medium |
| 🟡 P1 | **Arch** | Split SneakerProductHero into sub-components | High |
| 🟠 P2 | **Perf** | Extract CSS to CSS modules | Medium |
| 🟠 P2 | **UX** | Add image loading skeletons | Medium |
| 🟠 P2 | **A11y** | Ensure colour contrast on dynamic backgrounds | Medium |
| 🟠 P2 | **UX** | Tune animation timings per recommendations | Low |
| 🟠 P2 | **A11y** | Add pinch-to-zoom as touch alternative to loupe | High |
| 🟢 P3 | **DX** | Remove base64 images from source files | Low |
| 🟢 P3 | **A11y** | Add Home/End key support to slider | Low |
| 🟢 P3 | **UX** | Add safe-area padding for notched devices | Low |

---

> [!IMPORTANT]  
> **The P0 JSX corruption in `rotate-product.ts` will prevent compilation.** The clean version exists in `rotate-product-hero.ts` — use that as the source of truth and discard the corrupted copy.

> [!TIP]  
> The `components.ts` (SneakerProductHero) is well-engineered but should be decomposed into 4-5 sub-components: `SneakerStage`, `SneakerBuyPanel`, `SneakerGallery`, `SneakerToast`, and `SneakerLikeButton` for maintainability.



---

## Archived from: `attached_assets/attached_assets/REPAIR-ACCESSIBILITY_1795598887162.md`

# Accessibility Repair Document

> **Target Standard:** WCAG 2.2 Level AA  
> **Components:** RotatingFlavorSlider + SneakerProductHero

---

## 1. Focus Trap for Gallery Modal (P0)

### Problem
The `SneakerProductHero` gallery viewer (`snp-viewer`) is a full-screen modal overlay but does NOT trap focus. Users can Tab out of the modal into hidden content behind the scrim.

### Fix: Add Focus Trap

```tsx
// Add this utility at the top of the file:
function trapFocus(container: HTMLElement) {
  const focusable = container.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  
  const handler = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
  };
  
  container.addEventListener('keydown', handler);
  return () => container.removeEventListener('keydown', handler);
}

// In the viewer useEffect (around line 576):
React.useEffect(() => {
  if (viewer === null) return;
  
  const box = boxRef.current?.closest('.snp-viewer') as HTMLElement | null;
  let cleanupTrap: (() => void) | undefined;
  
  if (box) {
    cleanupTrap = trapFocus(box);
    // Also prevent body scroll
    document.body.style.overflow = 'hidden';
  }
  
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") closeViewer();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  };
  window.addEventListener("keydown", onKey);
  
  return () => {
    window.removeEventListener("keydown", onKey);
    cleanupTrap?.();
    document.body.style.overflow = '';
  };
}, [viewer === null, closeViewer, step]);
```

---

## 2. Toast Announcements (P0)

### Problem
When an item is added to cart, the toast notification appears visually but is NOT announced to screen readers — there is no `aria-live` region on the toast.

### Fix

```tsx
// CURRENT toast JSX:
<div ref={toastRef} className="snp-toast" ... >

// FIXED:
<div 
  ref={toastRef} 
  className="snp-toast" 
  role="status" 
  aria-live="polite"
  aria-atomic="true"
>
```

---

## 3. Colour Contrast on Dynamic Backgrounds

### Problem
The RotatingFlavorSlider uses white text (`color: #fff`) over dynamic background colours defined per slide (e.g., `#43568c`). Some colour values may fail WCAG AA contrast ratio (4.5:1 for normal text).

### Fix: Add Semi-Transparent Backdrop

The `.rfs-shade` overlay already exists but at only `opacity: 0.3`. Increase for text areas:

```css
/* Add a stronger overlay behind copy area only */
.rfs-copy::before {
  content: "";
  position: absolute;
  inset: -1em -2em;
  background: rgba(0, 0, 0, 0.25);
  border-radius: 1em;
  filter: blur(2em);
  pointer-events: none;
  z-index: -1;
}
```

**Alternative: Programmatic contrast check:**
```tsx
// Utility to determine if white text has sufficient contrast on a colour
function needsDarkOverlay(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5; // Light background needs darker overlay
}
```

---

## 4. Sold-Out Size Visual Indicator

### Problem
Sold-out sizes rely on reduced opacity (`.snp-size:disabled { opacity: .35 }`) which is colour-only information — users with low vision may not perceive the difference.

### Fix: Add Strikethrough + Text Label

```css
.snp-size:disabled {
  opacity: .5;
  cursor: not-allowed;
  border-width: 1px;
  text-decoration: line-through;
  position: relative;
}

/* Optional: diagonal strike line for extra clarity */
.snp-size:disabled::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top right,
    transparent calc(50% - 0.5px),
    currentColor calc(50% - 0.5px),
    currentColor calc(50% + 0.5px),
    transparent calc(50% + 0.5px)
  );
  opacity: 0.6;
  pointer-events: none;
}
```

Also add `aria-disabled="true"` and descriptive `aria-label`:
```tsx
<button
  type="button"
  className="snp-size"
  disabled={isSoldOut}
  aria-pressed={size === s.label}
  aria-label={isSoldOut ? `Size ${s.label} — sold out` : `Size ${s.label}`}
>
```

---

## 5. Touch Zoom Alternative for Loupe

### Problem
The magnifying loupe is mouse/pen only. Touch users get no zoom capability at all — `onStageDown` returns early for `pointerType === "touch"`.

### Fix: Tap-to-Open Gallery on Touch

Currently touch users see a "TAP TO VIEW" hint. Ensure this opens the gallery reliably:

```tsx
const onStageDown = (e: React.PointerEvent) => {
  lastPointer.current = e.pointerType;
  
  if (e.pointerType === "touch") {
    // Open gallery for touch users (they can pinch-zoom there)
    openViewer(0);
    return;
  }
  
  if (e.button !== 0) return;
  // ... rest of loupe logic
};
```

Then in the gallery viewer, enable native pinch-to-zoom:
```css
.snp-frame .snp-view {
  touch-action: pinch-zoom; /* Allow native pinch */
}
```

---

## 6. RotatingFlavorSlider Keyboard Enhancements

### Current
Only ArrowLeft/ArrowRight are supported.

### Fix: Add Home, End, Tab Navigation

```tsx
const onKey = (e: React.KeyboardEvent) => {
  switch (e.key) {
    case "ArrowRight":
      go(active + 1);
      break;
    case "ArrowLeft":
      go(active - 1);
      break;
    case "Home":
      go(0);
      break;
    case "End":
      go(n - 1);
      break;
    default:
      return; // Don't preventDefault for unhandled keys
  }
  e.preventDefault();
};
```

---

## 7. Screen Reader SVG Ring Decoration

### Problem
The decorative circle and dot on the SVG ring are not hidden from assistive technology.

### Fix
```tsx
{/* Add aria-hidden to decorative elements */}
<circle r={R_LINE} fill="none" stroke="rgba(255,255,255,.28)" strokeWidth=".3" aria-hidden="true" />
<g ref={dot} className="rfs-dot" style={...} aria-hidden="true">
  <circle cy={-R_LINE} r="1.25" fill="#fff" />
</g>
```

---

## 8. Gallery Modal Body Scroll Lock

### Problem
When the gallery viewer is open, the page behind it can still scroll.

### Fix (included in Section 1 above, repeated for clarity):
```tsx
// When viewer opens:
document.body.style.overflow = 'hidden';

// When viewer closes:
document.body.style.overflow = '';
```

---

## 9. Implementation Checklist

- [ ] Add focus trap to gallery viewer modal
- [ ] Add `role="status"` and `aria-live="polite"` to toast element
- [ ] Add contrast-enhancing overlay behind slider copy
- [ ] Add strikethrough + `aria-label` to disabled/sold-out sizes
- [ ] Enable gallery open on touch-tap for loupe alternative
- [ ] Add pinch-to-zoom in gallery for touch devices
- [ ] Add Home/End key navigation to slider
- [ ] Add `aria-hidden="true"` to decorative SVG ring elements
- [ ] Lock body scroll when gallery modal is open
- [ ] Test with VoiceOver (macOS/iOS) and NVDA (Windows)
- [ ] Run axe-core automated audit
- [ ] Verify contrast ratios with all slide background colours



---

## Archived from: `attached_assets/attached_assets/REPAIR-PERFORMANCE_1795598887163.md`

# Performance & UI Optimization Repair Document

> **Components:** RotatingFlavorSlider + SneakerProductHero  
> **Goal:** Achieve consistent 60fps, reduce bundle impact, fix GPU layer management

---

## 1. GPU Layer Management

### 1.1 Problem: Permanent `will-change`

**Current (rotate-product.ts CSS):**
```css
.rfs-txt   { will-change: opacity, transform }
.rfs-cake  { will-change: transform }
.rfs-decor { will-change: opacity, transform }
```

These create persistent compositor layers consuming VRAM even when the user is not scrolling.

### 1.2 Fix: Dynamic `will-change` via ScrollTrigger

```tsx
// In the useEffect where ScrollTrigger is created:
const st = ScrollTrigger.create({
  trigger: track.current,
  start: "top top",
  end: "bottom bottom",
  onEnter: () => {
    // Promote layers when scrolling begins
    document.querySelectorAll('.rfs-txt, .rfs-cake, .rfs-decor').forEach(el => {
      (el as HTMLElement).style.willChange = 'opacity, transform';
    });
  },
  onLeave: () => {
    // Demote layers when section is passed
    document.querySelectorAll('.rfs-txt, .rfs-cake, .rfs-decor').forEach(el => {
      (el as HTMLElement).style.willChange = 'auto';
    });
  },
  onEnterBack: () => {
    document.querySelectorAll('.rfs-txt, .rfs-cake, .rfs-decor').forEach(el => {
      (el as HTMLElement).style.willChange = 'opacity, transform';
    });
  },
  onLeaveBack: () => {
    document.querySelectorAll('.rfs-txt, .rfs-cake, .rfs-decor').forEach(el => {
      (el as HTMLElement).style.willChange = 'auto';
    });
  },
  snap: /* ... existing snap config ... */,
  onUpdate: (self) => apply(positionAt(self.progress, n)),
  onRefresh: (self) => apply(positionAt(self.progress, n)),
});
```

**Remove from CSS:**
```css
/* REMOVE these will-change declarations from the CSS string */
.rfs-txt   { /* remove: will-change: opacity, transform */ }
.rfs-cake  { /* remove: will-change: transform */ }
.rfs-decor { /* remove: will-change: opacity, transform */ }
```

---

## 2. Image Loading Optimization

### 2.1 Problem: All Slide Images Loaded Eagerly

Both components render ALL slide/variant images immediately with `opacity: 0`. This wastes bandwidth for images the user may never see.

### 2.2 Fix: Lazy Loading + Priority on Active

**RotatingFlavorSlider:**
```tsx
<img
  key={"c" + i}
  ref={(el) => { photos.current[i] = el }}
  src={s.image}
  alt={i === active ? s.alt ?? s.title : ""}
  width={440}
  height={440}
  draggable={false}
  loading={i === 0 ? "eager" : "lazy"}        // ADD
  fetchPriority={i === 0 ? "high" : "auto"}    // ADD
  style={{ opacity: i ? 0 : 1 }}
/>
```

**SneakerProductHero — Shoe images:**
```tsx
<img
  ref={(el) => { shoeRefs.current[i] = el }}
  className="snp-shoe"
  src={vv.src}
  alt={vv.name + " colourway"}
  draggable={false}
  loading={i === active ? "eager" : "lazy"}     // ADD
  fetchPriority={i === active ? "high" : "auto"} // ADD
/>
```

---

## 3. CSS Extraction

### 3.1 Problem: Inline `<style>` Re-injected on Every Mount

Both components inject a `<style>` tag directly in JSX. This:
- Re-parses CSS on every component mount
- Prevents browser CSS caching
- Creates duplicate `<style>` tags if component is used multiple times

### 3.2 Fix: Extract to CSS Module Files

**Option A: CSS Module (recommended for shadcn)**
```
components/ui/rotating-flavor-slider.module.css
components/ui/sneaker-product-hero.module.css
```

**Option B: If inline CSS must stay, memoize it:**
```tsx
// At module level (outside the component):
const styleSheet = React.createElement('style', null, CSS);

// In JSX, replace <style>{CSS}</style> with:
{styleSheet}
```

This prevents re-creating the style element on every render.

---

## 4. Scroll Handler Optimization

### 4.1 Problem: `apply()` Loop Runs on Every Scroll Frame

The `apply` function in RotatingFlavorSlider loops through ALL slides on every scroll event, writing to multiple DOM elements.

### 4.2 Fix: Early Exit for Unchanged Position

```tsx
const lastP = React.useRef(-1)

const apply = (p: number) => {
  // Skip if position hasn't changed meaningfully
  if (Math.abs(p - lastP.current) < 0.0001) return
  lastP.current = p

  const still = reduced.current
  const base = clamp(Math.floor(p), 0, n - 1)
  // ... rest of apply function
}
```

### 4.3 Fix: Only Update Visible Neighbours

```tsx
const apply = (p: number) => {
  // ...
  const base = clamp(Math.floor(p), 0, n - 1)
  
  // Only update slides that are visible (current and adjacent)
  const start = Math.max(0, base - 1)
  const end = Math.min(n - 1, base + 2)
  
  for (let i = start; i <= end; i++) {
    // ... existing per-slide updates
  }
  
  // Hide all others
  for (let i = 0; i < start; i++) {
    const ph = photos.current[i]
    if (ph && ph.style.opacity !== "0") ph.style.opacity = "0"
  }
  for (let i = end + 1; i < n; i++) {
    const ph = photos.current[i]
    if (ph && ph.style.opacity !== "0") ph.style.opacity = "0"
  }
}
```

---

## 5. GSAP Migration to `@gsap/react`

### 5.1 Current Pattern (Problematic)

```tsx
React.useEffect(() => {
  // GSAP setup
  const st = ScrollTrigger.create({ ... })
  return () => { st.kill() }
}, [n, slides, angles, turn])
```

### 5.2 Recommended Pattern

```tsx
import { useGSAP } from "@gsap/react"

// Inside component:
useGSAP(() => {
  if (!n || !track.current || !root.current) return
  
  const st = ScrollTrigger.create({ ... })
  
  // useGSAP handles cleanup automatically
}, { 
  scope: track, 
  dependencies: [n, slides, angles, turn] 
})
```

**Benefits:**
- Automatic cleanup of all GSAP instances within scope
- Safe with React 18 Strict Mode double-mounting
- Context-scoped selectors prevent leaking animations

---

## 6. Animation Timing Refinements

### 6.1 RotatingFlavorSlider

```tsx
// CURRENT
snap: { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.08 }

// OPTIMIZED — snappier feel
snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.5 }, delay: 0.06 }
```

### 6.2 SneakerProductHero

```tsx
// Shoe exit — CURRENT: 0.45s → OPTIMIZED: 0.35s
gsap.to(shoes[prev], { yPercent: -130, rotation: -7, autoAlpha: 0, duration: 0.35, ease: "power2.in" })

// Shoe enter — CURRENT: 0.7s → OPTIMIZED: 0.6s
gsap.fromTo(shoes[next],
  { yPercent: 130, rotation: 9, autoAlpha: 0 },
  { yPercent: 0, rotation: 0, autoAlpha: 1, duration: 0.6, ease: "back.out(1.3)", delay: 0.04 }
)

// Cart busy → done — CURRENT: 650ms → OPTIMIZED: 400ms
later(reduce ? 0 : 400, () => { setCart("done"); showToast() })

// Toast display — CURRENT: 3s → OPTIMIZED: 2.5s
toastTimer.current = gsap.delayedCall(2.5, () => ...)
```

---

## 7. Implementation Checklist

- [ ] Remove permanent `will-change` from CSS; add dynamic management via ScrollTrigger hooks
- [ ] Add `loading="lazy"` and `fetchPriority` to non-active images
- [ ] Extract CSS to module files or memoize the style element
- [ ] Add early-exit check to `apply()` for unchanged positions
- [ ] Limit `apply()` loop to visible neighbours only
- [ ] Install `@gsap/react` and migrate effects to `useGSAP`
- [ ] Apply animation timing refinements
- [ ] Clear `will-change` in SneakerProductHero `onComplete` callbacks
- [ ] Profile with Chrome DevTools Layers panel to verify layer count
- [ ] Run Lighthouse performance audit before and after



---

## Archived from: `attached_assets/attached_assets/REPAIR-RESPONSIVENESS_1795598887164.md`

# Responsiveness Repair Document

> **Components:** RotatingFlavorSlider + SneakerProductHero  
> **Target Viewports:** Desktop (1024+), Tablet (641–1023), Mobile (≤640)

---

## 1. RotatingFlavorSlider — Responsive Fixes

### 1.1 Current State

The component uses CSS container queries with a single breakpoint:

```css
/* Only breakpoint: mobile ≤ 640px */
@container (max-width:640px) {
  .rfs-stage { --u: min(1.25cqw, 1.2cqh) }
  .rfs-stage .rfs-wheel { top: 76% }
  .rfs-stage .rfs-copy { top: calc(var(--u) * 14) }
}
```

### 1.2 Add Tablet Breakpoint

```css
/* TABLET: 641px – 1023px */
@container (min-width:641px) and (max-width:1023px) {
  .rfs-stage {
    --u: min(1.1cqw, 1.5cqh);
  }
  .rfs-stage .rfs-wheel {
    top: 85%;
  }
  .rfs-stage .rfs-copy {
    top: calc(var(--u) * 10);
  }
  .rfs-title {
    font-size: max(24px, calc(var(--u) * 2.2));
  }
  .rfs-desc {
    font-size: max(13px, calc(var(--u) * 1.05));
  }
  .rfs-nav {
    width: max(38px, calc(var(--u) * 2.8));
    height: max(38px, calc(var(--u) * 2.8));
  }
  .rfs-ring text {
    font-size: 4.2px; /* Slightly larger for tablet readability */
  }
}
```

### 1.3 Mobile Improvements

```css
/* ENHANCED MOBILE: ≤ 640px */
@container (max-width:640px) {
  .rfs-stage {
    --u: min(1.25cqw, 1.2cqh);
  }
  .rfs-stage .rfs-wheel {
    top: 76%;
  }
  .rfs-stage .rfs-copy {
    top: calc(var(--u) * 14);
  }

  /* NEW: Ring text readability */
  .rfs-ring text {
    font-size: 4.8px;
    letter-spacing: .15em;
  }

  /* NEW: Navigation safe area */
  .rfs-nav {
    width: max(40px, calc(var(--u) * 3));
    height: max(40px, calc(var(--u) * 3));
    bottom: max(calc(var(--u) * 2.4), env(safe-area-inset-bottom, 12px));
  }
  .rfs-nav[data-dir=prev] {
    left: max(calc(var(--u) * 2.4), 12px);
  }
  .rfs-nav[data-dir=next] {
    right: max(calc(var(--u) * 2.4), 12px);
  }

  /* NEW: Larger touch targets for cake area */
  .rfs-cake {
    left: calc(var(--u) * -26);
    top: calc(var(--u) * -26);
    width: calc(var(--u) * 52);
    height: calc(var(--u) * 52);
  }

  /* NEW: Description text truncation */
  .rfs-desc {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}

/* NEW: Very small phones (≤ 380px) */
@container (max-width:380px) {
  .rfs-stage {
    --u: min(1.4cqw, 1.1cqh);
  }
  .rfs-title {
    font-size: max(18px, calc(var(--u) * 1.6));
  }
  .rfs-desc {
    -webkit-line-clamp: 2;
  }
  .rfs-ring text {
    font-size: 5.2px;
  }
}
```

### 1.4 Landscape Mobile Fix

```css
/* Landscape orientation on mobile */
@container (max-width:900px) and (max-height:500px) {
  .rfs-stage {
    --u: min(1cqw, 2cqh);
  }
  .rfs-stage .rfs-copy {
    top: calc(var(--u) * 2);
  }
  .rfs-stage .rfs-wheel {
    top: calc(100% + var(--u) * -6);
  }
  .rfs-title {
    font-size: max(16px, calc(var(--u) * 1.4));
  }
  .rfs-desc {
    display: none; /* Hide in landscape mobile to save space */
  }
}
```

---

## 2. SneakerProductHero — Responsive Fixes

### 2.1 Current State

Single breakpoint at 760px container width:

```css
@container (max-width:760px) {
  .snp-body { grid-template-columns: 1fr; ... }
  /* ... full mobile overrides */
}
```

### 2.2 Add Tablet Breakpoint

```css
/* TABLET: 761px – 1100px */
@container (min-width:761px) and (max-width:1100px) {
  .snp-body {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 2cqw;
    padding: 3cqw 5cqw;
    align-content: start;
  }

  /* Info spans full width at top */
  .snp-info {
    grid-column: 1 / -1;
  }
  .snp-title {
    max-width: none;
    font-size: max(24px, 2.8cqw);
  }
  .snp-desc {
    max-width: none;
    margin-top: 2cqw;
  }

  /* Stage gets left column */
  .snp-stage {
    min-height: 36cqw;
    max-height: none;
  }

  /* Buy gets right column */
  .snp-buy {
    padding-top: 1cqw;
  }

  .snp-thumbs {
    margin-top: 4cqw;
    gap: 1.6cqw;
  }
  .snp-thumb {
    width: 5.5cqw;
    height: 3.5cqw;
  }

  /* Word behind shoe scales */
  .snp-word {
    font-size: 14cqw;
  }

  /* Adjust background gradient */
  .snp-bg {
    --snp-gy: 38%;
    --snp-gs: 60% 50%;
  }

  /* Sizes grid wraps */
  .snp-sizes {
    flex-wrap: wrap;
    gap: 1.2cqw;
  }

  .snp-swatches {
    gap: 1.8cqw;
    margin-top: 2cqw;
  }

  .snp-actions {
    margin-top: 3cqw;
    gap: 2.4cqw;
  }
}
```

### 2.3 Mobile Improvements

```css
/* ENHANCED MOBILE additions to existing @container (max-width:760px) */

/* Touch targets: Apple HIG minimum 44×44pt */
.snp-size {
  width: max(44px, 3.1cqw);
  height: max(44px, 3.1cqw);
}
.snp-swatch {
  width: max(44px, 3.1cqw);
  height: max(44px, 3.1cqw);
}

/* Safe area for notched devices */
.snp-toast {
  bottom: max(20px, calc(env(safe-area-inset-bottom, 0px) + 12px));
}

/* Gallery viewer safe padding */
.snp-viewer {
  padding: max(12px, env(safe-area-inset-top, 12px))
           max(12px, env(safe-area-inset-right, 12px))
           max(12px, env(safe-area-inset-bottom, 12px))
           max(12px, env(safe-area-inset-left, 12px));
}

/* CTA full width */
.snp-cta {
  flex: 1;
  height: max(48px, 4.4cqw); /* Larger tap target */
}

/* Like button larger */
.snp-like {
  width: max(44px, 2.4cqw);
  height: max(44px, 2.4cqw);
}
```

### 2.4 Small Phone Fix

```css
/* Very small phones (≤ 380px) */
@container (max-width:380px) {
  .snp-body {
    padding: 16px 14px 60px;
  }
  .snp-title {
    font-size: max(20px, 5cqw);
  }
  .snp-desc {
    font-size: max(12px, 3.2cqw);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .snp-sizes {
    gap: 8px;
  }
  .snp-swatches {
    gap: 10px;
  }
  .snp-thumb {
    width: 48px;
    height: 32px;
  }
}
```

---

## 3. Implementation Checklist

- [ ] Add tablet breakpoint CSS to RotatingFlavorSlider
- [ ] Add tablet breakpoint CSS to SneakerProductHero
- [ ] Add safe-area-inset padding for notched devices (both)
- [ ] Increase touch targets to minimum 44×44 on mobile (both)
- [ ] Add landscape mobile overrides (RotatingFlavorSlider)
- [ ] Add small-phone breakpoint (≤380px) for both components
- [ ] Test on iPhone SE (375px), iPhone 15 Pro (393px), iPad Mini (744px), iPad Air (820px)
- [ ] Test scroll behaviour on iOS Safari (rubber-band scrolling affects pinned sections)
- [ ] Test with device rotation — `invalidateOnRefresh: true` is set but needs verification



---

## Archived from: `attached_assets/attached_assets/IMPLEMENTATION-sneaker-hero-fixes_1795598887162.txt`

================================================================================
 IMPLEMENTATION FILE: SneakerProductHero Fixes
 Component: components.ts → sneaker-product-hero.tsx
 Target Path: /components/ui/sneaker-product-hero.tsx
================================================================================

ACTION 1: USE CORRECT SOURCE
─────────────────────────────
The component in components.ts (the code block labelled "sneaker-product-hero.tsx")
is the source of truth. Copy ONLY the TSX code block to:

  /components/ui/sneaker-product-hero.tsx

The demo.tsx code block should go to your page/demo file separately.


ACTION 2: INSTALL DEPENDENCIES
────────────────────────────────
pnpm add gsap @gsap/react


ACTION 3: ADD FOCUS TRAP UTILITY
────────────────────────────────
ADD this function at the top of the file, after the imports:

function trapFocus(container: HTMLElement) {
  const focusable = container.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const handler = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last?.focus() }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first?.focus() }
    }
  };
  container.addEventListener('keydown', handler);
  return () => container.removeEventListener('keydown', handler);
}


ACTION 4: UPDATE GALLERY KEYBOARD HANDLER
──────────────────────────────────────────
REPLACE the gallery keyboard useEffect (around line 576):

BEFORE:
  React.useEffect(() => {
    if (viewer === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer()
      else if (e.key === "ArrowRight") step(1)
      else if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [viewer === null, closeViewer, step])

AFTER:
  React.useEffect(() => {
    if (viewer === null) return
    const viewerEl = boxRef.current?.closest('.snp-viewer') as HTMLElement | null
    let cleanupTrap: (() => void) | undefined
    if (viewerEl) {
      cleanupTrap = trapFocus(viewerEl)
      document.body.style.overflow = 'hidden'
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer()
      else if (e.key === "ArrowRight") step(1)
      else if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      cleanupTrap?.()
      document.body.style.overflow = ''
    }
  }, [viewer === null, closeViewer, step])


ACTION 5: ADD ARIA-LIVE TO TOAST
────────────────────────────────
In the JSX, FIND the toast div (around line ~945 in the full file):

BEFORE:
  <div ref={toastRef} className="snp-toast">

AFTER:
  <div ref={toastRef} className="snp-toast" role="status" aria-live="polite" aria-atomic="true">


ACTION 6: ADD TABLET BREAKPOINT TO CSS
───────────────────────────────────────
In the CSS template literal, BEFORE the @container (max-width:760px) block,
ADD this new block:

@container (min-width:761px) and (max-width:1100px){
  .snp-body{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:2cqw;padding:3cqw 5cqw;align-content:start}
  .snp-info{grid-column:1/-1}
  .snp-title{max-width:none;font-size:max(24px,2.8cqw)}
  .snp-desc{max-width:none;margin-top:2cqw}
  .snp-stage{min-height:36cqw;max-height:none}
  .snp-word{font-size:14cqw}
  .snp-thumbs{margin-top:4cqw;gap:1.6cqw}
  .snp-thumb{width:5.5cqw;height:3.5cqw}
  .snp-sizes{flex-wrap:wrap;gap:1.2cqw}
  .snp-swatches{gap:1.8cqw;margin-top:2cqw}
  .snp-actions{margin-top:3cqw;gap:2.4cqw}
  .snp-bg{--snp-gy:38%;--snp-gs:60% 50%}
}


ACTION 7: IMPROVE MOBILE TOUCH TARGETS
───────────────────────────────────────
In the existing @container (max-width:760px) block, ADD these rules:

  .snp-size{width:max(44px,3.1cqw);height:max(44px,3.1cqw)}
  .snp-swatch{width:max(44px,3.1cqw);height:max(44px,3.1cqw)}
  .snp-like{width:max(44px,2.4cqw);height:max(44px,2.4cqw)}
  .snp-cta{height:max(48px,4.4cqw)}
  .snp-toast{bottom:max(20px,calc(env(safe-area-inset-bottom,0px) + 12px))}
  .snp-viewer{padding:max(12px,env(safe-area-inset-top,12px)) max(12px,env(safe-area-inset-right,12px)) max(12px,env(safe-area-inset-bottom,12px)) max(12px,env(safe-area-inset-left,12px))}


ACTION 8: FIX SOLD-OUT SIZE ACCESSIBILITY
──────────────────────────────────────────
In the CSS, CHANGE:

BEFORE:
  .snp-size:disabled{opacity:.35;cursor:not-allowed;border-width:1px}

AFTER:
  .snp-size:disabled{opacity:.5;cursor:not-allowed;border-width:1px;text-decoration:line-through}

In the JSX, CHANGE the size button:

BEFORE:
  <button type="button" className="snp-size" disabled={...} aria-pressed={size === s.label}>

AFTER:
  <button type="button" className="snp-size" disabled={...} aria-pressed={size === s.label}
    aria-label={isSoldOut ? `Size ${s.label} — sold out` : `Size ${s.label}`}>


ACTION 9: ENABLE TOUCH-TO-GALLERY
──────────────────────────────────
CHANGE the onStageDown function:

BEFORE:
  const onStageDown = (e: React.PointerEvent) => {
    lastPointer.current = e.pointerType
    if (e.pointerType === "touch" || e.button !== 0) return
    // ... loupe logic
  }

AFTER:
  const onStageDown = (e: React.PointerEvent) => {
    lastPointer.current = e.pointerType
    if (e.pointerType === "touch") {
      openViewer(0)
      return
    }
    if (e.button !== 0) return
    // ... loupe logic
  }


ACTION 10: ADD LAZY LOADING TO SHOE IMAGES
───────────────────────────────────────────
In the shoe image rendering, ADD loading attribute:

BEFORE:
  <img
    ref={(el) => { shoeRefs.current[i] = el }}
    className="snp-shoe"
    src={vv.src}
    alt={...}
    draggable={false}
  />

AFTER:
  <img
    ref={(el) => { shoeRefs.current[i] = el }}
    className="snp-shoe"
    src={vv.src}
    alt={...}
    draggable={false}
    loading={i === active ? "eager" : "lazy"}
  />


ACTION 11: CLEAR CART TIMERS ON RE-USE
───────────────────────────────────────
In the addToCart function, ADD at the beginning:

  const addToCart = () => {
    if (cart !== "idle" || avail(shown.current, size).soldOut) return
    // Clear any existing timers first
    cartTimers.current.forEach(clearTimeout)
    cartTimers.current = []
    // ... rest of function
  }


ACTION 12: TUNE ANIMATION TIMINGS
──────────────────────────────────
In the pick function:

  CHANGE shoe exit duration:  0.45 → 0.35
  CHANGE shoe enter duration: 0.7  → 0.6
  CHANGE shoe enter delay:    0.06 → 0.04

In addToCart:

  CHANGE busy delay:   650 → 400
  CHANGE total reset: 2100 → 1700

In showToast:

  CHANGE toast linger: gsap.delayedCall(3, ...) → gsap.delayedCall(2.5, ...)


================================================================================
 END OF IMPLEMENTATION FILE
================================================================================


