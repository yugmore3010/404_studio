# Design System Specification (`src/DESIGN.md`)

> Stage 1 reference specification for **404 Studio**. All subsequent stages (pages, case studies, team, studio, contact) must adhere strictly to these tokens, components, and rules.

---

## 1. Visual Philosophy & Direction

This system blends two core editorial/engineering aesthetics:
- **Atmospheric Technical Depth** (`checkpointresearch.ca`): Deep-navy base (`#050B24`) illuminated by a glowing radial `#2552fc` core, mono `[ bracket ]` section metadata, oversized `Unbounded` headlines mixing Light (`300`) and Bold (`700`) weights, `01 / 02 / 03` numbered index markers, dot-matrix telemetry numbers (`Doto`), and confident high-contrast CTA bands.
- **Architectural Ruled Grid** (`nualt.fr`): Everything lives inside crisp 1px bordered boxes (`Box` / `BoxGrid`) with collapsed shared edges, subtle `+` corner tick marks, generous internal padding (`24px–40px`), almost zero drop shadows, crisp `0–4px` radii, and calm `#F4F2E8` cream sections alternating against deep-blue gradient bands.

---

## 2. Color Tokens (Tailwind v4 `@theme` in `src/styles/globals.css`)

**Rule:** Never hardcode hex values inside React components. Always reference Tailwind theme classes (`bg-brand-blue`, `text-ink`, `border-line-light`, etc.).

| Token | Value | Role |
| :--- | :--- | :--- |
| `brand-blue` | `#2552fc` | Primary accent: CTAs, active states, hover borders, gradient bulb core |
| `blue-950` | `#050B24` | Deep navy base for dark sections & gradient canvas |
| `blue-900` | `#0A1A5C` | Mid-deep atmospheric blue for depth layers |
| `blue-700` | `#1738C4` | Supporting intense blue gradient ring / hover accent |
| `blue-300` | `#8FA8FF` | Soft secondary glow, dark-surface focus rings, muted dark-mode links |
| `blue-100` | `#E6ECFF` | Light tint surface for subtle blue fills |
| `cream` | `#F4F2E8` | Editorial light section background & Footer canvas |
| `ink` | `#0B0F1A` | Primary body & headline text on light surfaces |
| `white` | `#FFFFFF` | Primary text on dark surfaces & inverted button background |
| `line-light` | `rgba(11, 15, 26, 0.14)` | 1px structural borders & container guide lines on light/cream |
| `line-dark` | `rgba(255, 255, 255, 0.16)` | 1px structural borders & container guide lines on dark navy |

**Section Rhythm:** Alternate bands between `GradientBackdrop` (deep-blue) and `cream` (`#F4F2E8`) to maintain contrast and pacing.

---

## 3. Typography & Self-Hosted Fonts (`@fontsource`)

All fonts are self-hosted via `@fontsource` (zero external font CDNs) with `font-display: swap`.

| Tailwind Class | Family | Weights Loaded | Usage & Rules |
| :--- | :--- | :--- | :--- |
| `font-display` | `Unbounded` | `300`, `400`, `500`, `700` | Hero & section display headlines. Sentence case, tight tracking (`-0.02em`). Mix `font-light` (`300`) and `font-bold` (`700`) within the same headline for editorial tension. |
| `font-sans` | `Inter` | `400`, `700` | Body copy, paragraphs, form labels, long-form UI text. |
| `font-mono` | `JetBrains Mono` | `200`, `300`, `400`, `500` | Uppercase metadata, navigation, `[ bracket ]` tags, `01/02/03` numbering, buttons. Tracking `0.08em`, size `11px–13px`. |
| `font-dot` | `Doto` | `200`, `400`, `700` | Dot-matrix display accents: big stat numbers, one spotlight word in hero headlines, section index numbers, loader numerals. |
| `font-code` | `IBM Plex Mono` | `400` | Technical captions, coordinate readouts, code snippets. |
| `font-brand` | `Garet` (fallback `Unbounded` Bold) | `700–800` | Exclusively for the **404 Studio** wordmark (`Wordmark` component). |

---

## 4. Box & Grid System

- **Container (`Container`)**: `max-w-[1280px]` centered, 12-column grid capability, flanked by visible `1px` vertical guide lines (`line-light` or `line-dark` via `tone="light" | "dark"`) along container edges.
- **Ruled Sheet (`BoxGrid` + `Box`)**:
  - `Box` uses a `1px` border (`line-light` or `line-dark` via `tone` prop).
  - Inside `BoxGrid`, adjacent boxes collapse top/left borders so the entire grid reads as a single ruled architectural sheet.
  - Padding variants: `sm` (`p-6` / `24px`), `md` (`p-8` / `32px`), `lg` (`p-8 md:p-10` / `32px–40px`).
  - Optional corner `+` tick marks (`corners?: boolean`).
  - Optional top-left mono bracket label (`label?: string`, e.g., `"web"` renders `[ web ]`).
  - Interactive mode (`interactive?: boolean` or `href`/`to`/`onClick`): border shifts to `brand-blue`, subtle blue background tint (`bg-brand-blue/[0.04]` on light, `bg-brand-blue/[0.12]` on dark), and a right arrow slides in (always accessible on `:focus-within` and `@media (hover: none)`).
- **Radii:** `0px` (`rounded-none`) by default; at most `2px–4px` (`rounded-xs` / `rounded-sm`) for small pills/buttons where needed. No rounded blobs or soft drop shadows.

---

## 5. Signature Gradient Recipe (`<GradientBackdrop />`)

Component: `src/components/GradientBackdrop.tsx` with `variant="hero" | "section" | "cta"`.

1. **Base:** Deep navy `#050B24` (`bg-blue-950`).
2. **Primary Radial Glow:** Large elliptical radial gradient in `brand-blue` (`#2552fc`) anchored near bottom/center (`hero`: prominent rising orb; `section`: subtle low atmospheric horizon; `cta`: intense focused core).
3. **Secondary Soft Glow:** Offset radial gradient in `blue-300` (`#8FA8FF`) and `blue-700` (`#1738C4`) for luminous depth.
4. **Grid Overlay:** Faint `1px` `64px × 64px` grid (`rgba(255,255,255,0.06)`) masked radially so edges dissolve cleanly.
5. **Film Grain:** Inline SVG `feTurbulence` noise layer at `3.5%–4.5%` opacity (`mix-blend-overlay`) to eliminate gradient banding.
6. **Ambient Drift:** Smooth `24s–29s` CSS transform drift (`glow-drift`), strictly wrapped inside `@media (prefers-reduced-motion: no-preference)`.

---

## 6. Motion & Accessibility Rules

- **Scroll Reveals (`Reveal`)**: Fade in (`opacity: 0 -> 1`) + `16px` upward translation (`y: 16 -> 0`), `60ms` stagger step (`index * 0.06`), `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Button Hover**:
  - Primary (`variant="primary"`): Solid `brand-blue` fill with `white` text -> inverts on hover to `white` fill with `brand-blue` text (and crisp `brand-blue` border), trailing arrow nudges right (`translate-x-1`).
  - Secondary / Outline (`variant="outline"`): `1px` crisp border, inverts cleanly on hover.
- **Page Transitions**: Under `300ms` (`220ms` opacity/subtle transform).
- **Reduced Motion**: App wrapped in `<MotionConfig reducedMotion="user">`; `Reveal` uses `useReducedMotion()` to render statically at full opacity with zero translation when reduced motion is preferred; CSS ambient drift only runs inside `@media (prefers-reduced-motion: no-preference)`.
- **Focus & Semantics**: Proper landmark tags (`<header>`, `<nav>`, `<main>`, `<footer>`), visible `:focus-visible` outline (`2px solid`, `3px` offset), keyboard-navigable mobile menu (`Escape` closes, focus management), descriptive `alt` text and `aria-label`s.

---

## 7. Content Placeholder Rule

- **Single Source of Truth:** All brand copy, agency name (`AGENCY_NAME = "404 Studio"`), team members (`Abhishek Yadav`, etc.), projects (`Project Alpha`, etc.), clients, emails (`hello@404studio.com`), and social links live exclusively in `src/data/content.ts`.
- **No Lorem Ipsum:** Use concise, realistic placeholder copy so layouts reflect true line lengths and rhythm.
