---
name: Kinetic Monograph
colors:
  surface: '#f9f9f7'
  surface-dim: '#dadad8'
  surface-bright: '#f9f9f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f2'
  surface-container: '#eeeeec'
  surface-container-high: '#e8e8e6'
  surface-container-highest: '#e2e3e1'
  on-surface: '#1a1c1b'
  on-surface-variant: '#434655'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1ef'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e5e2e1'
  on-secondary-container: '#656464'
  tertiary: '#535555'
  on-tertiary: '#ffffff'
  tertiary-container: '#6c6d6d'
  on-tertiary-container: '#f0f0f0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#f9f9f7'
  on-background: '#1a1c1b'
  surface-variant: '#e2e3e1'
typography:
  display-hero:
    fontFamily: Syne
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 76px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Syne
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Syne
    fontSize: 44px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Syne
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Syne
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Syne
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-desktop: 1.5rem
  margin: 1.25rem
  margin-desktop: 4rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system expresses the intersection of high-tier digital engineering and avant-garde editorial publishing. Built for an elite creative software engineer, it rejects sterile developer portfolios and generic SaaS aesthetics in favor of structured architectural rigor, tactile graphic confidence, and curated white space.

The aesthetic fuses **Creative Editorial** clarity with an **Advanced Bento Grid** structure:
- **Tone & Mood:** Cerebral, authoritative, bespoke, and mathematically precise.
- **Target Audience:** Design directors, founders, venture partners, and world-class engineering teams seeking high-agency technical craft.
- **Stylistic Signatures:** 1px hairline division rules, intentional typographic hierarchy, asymmetric module composition, and selective bursts of electric kinetic color against warm paper-like backdrops.

## Colors

The palette operates on gallery-grade restraint: a warm linen base, pure obsidian ink for deep contrast, and a precise single-point electric cobalt injection.

### Application Guidelines
- **Canvas Base (`#FAFAF8`):** The non-white baseline canvas providing tactile warmth and reducing digital glare.
- **Surface Elevation (`#FFFFFF`):** Reserved exclusively for bento modules, elevated panels, and code execution cards.
- **Structure Hairlines (`#E5E5E5`):** Standard 1px boundary lines dividing bento cells and timeline demarcations.
- **Typography Primary (`#111111`):** High-contrast body, editorial headlines, and structural labels.
- **Typography Secondary (`#737373`):** Metadata, commit logs, dates, captions, and secondary links.
- **Accent Ignition (`#2563EB`):** Dedicated to dynamic interactive moments: active terminal cursors, link hovers, active filter indicators, and high-impact code callouts. Never used for large container backgrounds.

## Typography

The typography unites three distinct typographic personalities:
1. **Syne (Display & Headlines):** Sculptural, bold, and unapologetically expressive for high-impact project titles and section statements.
2. **Hanken Grotesk (Body & Narrative):** A refined, hyper-clean grotesque delivering effortless legibility across architectural case studies and project documentation.
3. **JetBrains Mono (Technical Metadata & Tags):** Industrial, developer-centric monospace reserved for architectural stack callouts, commit indicators, index counters, and system statuses. Always set uppercase when used as `label-caps`.

## Layout & Spacing

The foundation is built upon a 12-column asymmetric Bento Grid system governed by hard structural coordinates and modular balance.

### Grid Matrix
- **Desktop (1024px+):** 12 columns with `gutter-desktop` (1.5rem) and `margin-desktop` (4rem) margins. Bento modules occupy non-uniform spans (e.g., 8/4, 7/5, 4/4/4) with varied vertical aspect ratios (1:1, 2:1, 16:9).
- **Tablet (768px – 1023px):** 6 columns with 1.25rem gutters. Modules collapse into balanced halves (3/3) or full spans (6).
- **Mobile (< 768px):** 2 columns or single-column stack with `margin` (1.25rem). Heavy vertical flow; intricate multi-axis bento cards reflow to vertical aspect ratios.

### Spacing Principles
- Internal card padding strictly observes `space-md` on mobile and scales to `space-lg` or `space-xl` on flagship hero modules.
- Bento cards align to equal-height grid rows with CSS subgrid support for consistent baseline alignment of project metadata and launch links.

## Elevation & Depth

This system intentionally eliminates traditional multi-layered dropshadows and glossy skeuomorphism in favor of **structural boundary elevation** and **subtle surface luminous warmth**.

- **Level 0 (Canvas):** `#FAFAF8` background with no borders or shadows.
- **Level 1 (Bento Cells):** `#FFFFFF` surface bounded by a crisp `1px solid #E5E5E5`. No ambient shadow at rest.
- **Level 2 (Interactive Hover):** Upon cursor entrance, a micro-elevation trigger engages:
  - Border transitions to `rgba(37, 99, 235, 0.4)` (electric blue tint).
  - Ambient shadow activates: `0 12px 32px -8px rgba(17, 17, 17, 0.05), 0 2px 6px -1px rgba(17, 17, 17, 0.02)`.
  - Transform lift: `translateY(-2px)` with high-precision cubic-bezier easing (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Overlay & Command Palette:** Modal overlays utilize a frosted paper backdrop blur (`backdrop-filter: blur(8px); background: rgba(250, 250, 248, 0.85)`) coupled with a distinct 1px border (`#E5E5E5`) and sharp directional shadow (`0 20px 48px -12px rgba(17, 17, 17, 0.12)`).

## Shapes

The design uses a **Soft (Level 1)** geometric geometry to maintain a modern editorial aesthetic without appearing bulbous or toy-like.

- **Base Radius (0.25rem / 4px):** Applied to badges, tech stack pills, inline code containers, and micro button indicators.
- **Container Radius (`rounded-lg`, 0.5rem / 8px):** The standardized radius for all Bento cards, embedded terminal windows, project media viewports, and modals.
- **Outer Radius (`rounded-xl`, 0.75rem / 12px):** Reserved for entire nested bento frames or full-screen flyouts.
- **Inner Nested Rule:** When a container with an 8px radius contains a child container with a visible border or fill, the inner child takes a 4px radius to preserve concentric geometry.

## Components

### Buttons & Action Links
- **Primary Interactive:** Solid `#111111` fill, `#FFFFFF` text, `rounded` (4px). JetBrains Mono typography with a subtle uppercase format (`label-caps`). On hover: background shifts immediately to `#2563EB` with an arrow glyph shifting `+3px` horizontally.
- **Secondary Ghost:** 1px border in `#E5E5E5`, transparent background, `#111111` text. On hover: border color switches to `#111111` with an interior surface shift to `#FAFAF8`.
- **Text Link:** `#111111` with an underline positioned 4px below text (`text-decoration-thickness: 1px`). On hover, underline and text shift to `#2563EB`.

### Bento Project Cards
- **Structure:** `#FFFFFF` background, 1px `#E5E5E5` hairline border, 8px border radius.
- **Content Organization:** 
  - Top header: Monospaced project index counter (`01 // 08`) and category chip.
  - Body: Syne headline followed by short Hanken Grotesk editorial critique or technical summary.
  - Interactive Canvas / Media: Inset visual preview (WebGL canvas, interactive prototype, or code block) framed in a recessed `#FAFAF8` sub-container with 4px radius.
  - Footer: Monospaced tech stack list with subtle dot dividers (`TypeScript · Rust · WebGPU`).

### Chips & Badges
- **Technical Badges:** Built with JetBrains Mono (`label-code`). Surface `#FAFAF8`, 1px `#E5E5E5` border, `#737373` text, padding `2px 8px`, 4px radius.
- **System Status Chip:** Includes a 6px circular pulsing indicator dot (`#2563EB` with an animated ping ring) next to text such as `AVAILABLE FOR Q3 CONTRACTS`.

### Input & Terminal Controls
- **Command Bar / Search Inputs:** Minimalist surface, `#FFFFFF` background, 1px `#E5E5E5` outline, 8px radius. Text in `JetBrains Mono`. Focus state: border activates to `#2563EB` without thick outer focus halos. Monospaced hotkey chip (`⌘K`) anchored to the trailing edge.

### Code Viewer & Terminal Blocks
- **Container:** Dark or high-contrast variant within the bento matrix. Background `#111111`, text `#FAFAF8`, border `1px solid rgba(255, 255, 255, 0.1)`.
- **Header Bar:** 3 window control circles (subtle monochrome dots rather than bright macOS colors) and an active branch label (`git: main*`).
- **Syntax Highlighting:** Minimalist grayscale with `#2563EB` accentuating variables and return types.