# Ionio Landing Site - Design System & Visual Analysis

> **A comprehensive design breakdown of visual decisions, patterns, and aesthetics**  
> *Documented through live site analysis and codebase review*

---

## 📸 Live Site Visual Observations

### Homepage Hero (Desktop - 1440px)
- **Clean off-white background** (`#f8f9fb`) - warm, professional
- **Fixed navbar** with rounded corners, sits `top-2` with slight margin
- **Yellow/gold lighthouse logo** - memorable brand mark
- **Centered navigation**: Home, About, Blog links in muted gray
- **GitHub icon** (octicon) next to CTA
- **"Work with us" CTA** - dark navy (`#1d2736`), rounded-md, small shadow
- **Badge pill** with sparkle icon (✨) and "AI Strategy & Development" text
- **Large headline** in dark navy, ~48px, semibold weight
- **Description text** in muted gray, max-width constrained
- **Dual CTAs**: Primary filled + Outline secondary, stacked on mobile, inline on desktop
- **Logo marquee**: Grayscale logos with fade edges (gradient masks), infinite scroll
  - Logos: Standard Draft, DEX, Veerview (green), Supplier HQ, WordOut
  - Grayscale filter with hover:color reveal + brightness increase

### Blog Page
- **Hero badge**: Pencil emoji + "AI Insights & Research"
- **Large centered heading**: "Latest AI Research & Insights"
- **Top Picks section**: 3-column grid with separator line
- **Blog cards**:
  - Gradient placeholder images (blue→green→yellow gradient)
  - Rounded-lg corners (~11px)
  - Title, date, tag badge layout
  - Hover: image zoom (scale 1.05), title color change
- **Tab filters**: All, AI Strategy, ML Engineering, LLM Development
  - Active: filled dark, Inactive: outline

### Blog Post Page
- **Full-bleed hero image** with gradient overlay
- **Floating navbar** on gradient background
- **"Back to Blog" link** with arrow, ghost button style, backdrop blur
- **Metadata row**: Clock icon + "5 min read", Calendar icon + formatted date
- **Large white headline** with drop-shadow for legibility
- **Tag badges**: Semi-transparent glassmorphism (`bg-white/20 backdrop-blur-sm`)
- **Content area**: Clean prose styling with TOC sidebar

### About Page
- **"Our Story" heading** - large, bold, left-aligned
- **Tagline**: "We are driven by people and powered by AI innovation"
- **Body text**: Relaxed line-height, muted foreground color
- **Image gallery**: Gradient placeholder images (purple/blue tones)
- **Stats grid**: Large numbers (21M, 8+, 54, 113k+, 461k) with descriptions

### Footer
- **Dramatic gradient**: White → Navy (80% opacity) → Black
- **Full-width hero image**: Landscape/workspace photography
- **"IONIO" marquee**: Giant outlined text, scrolling horizontally
- **Company info**: Contact details, address in light gray on dark
- **Link columns**: Resources + Connect sections
- **Glassmorphism CTA**: "Work with us" with backdrop blur

---

## 🎨 Visual Identity Overview

### Brand Personality
- **Professional yet Approachable**: The design balances corporate credibility with modern warmth
- **Tech-Forward**: Clean lines, subtle gradients, and animated interactions signal innovation
- **Trustworthy**: Consistent spacing, clear hierarchy, and quality imagery build confidence

### Design Philosophy
The site follows a **"Subtle Complexity"** approach:
- Simple on the surface
- Rich details on inspection
- Depth through layered elements
- Motion adds life without distraction

---

## 🎨 Color Palette Deep Dive

### Primary Color System

#### Background Colors
```
┌─────────────────────────────────────────────────────────┐
│  BACKGROUND                                             │
│  oklch(0.9816 0.0017 247.839)                          │
│  ≈ #f8f9fb                                              │
│  A warm off-white with a subtle blue undertone          │
│  Creates softness vs pure white                         │
└─────────────────────────────────────────────────────────┘
```

#### Primary Navy
```
┌─────────────────────────────────────────────────────────┐
│  PRIMARY                                                │
│  rgb(29, 39, 54) → #1d2736                             │
│  Deep, trustworthy navy                                 │
│  Used for: CTAs, important text, active states         │
│                                                         │
│  PRIMARY HOVER                                          │
│  rgb(72, 82, 97) → #485261                             │
│  Lighter variation for hover states                     │
└─────────────────────────────────────────────────────────┘
```

#### Text Colors
```
┌─────────────────────────────────────────────────────────┐
│  HEADING TEXT                                           │
│  rgb(50, 60, 77) → #323c4d                             │
│  Slightly softer than pure black                        │
│  Easier on the eyes for long reading                    │
│                                                         │
│  LABEL/BODY TEXT                                        │
│  rgb(102, 110, 125) → #666e7d                          │
│  Muted gray for secondary content                       │
│  Provides clear visual hierarchy                        │
│                                                         │
│  TAG BACKGROUND                                         │
│  rgb(239, 241, 246) → #eff1f6                          │
│  Subtle gray tint for badges/tags                       │
└─────────────────────────────────────────────────────────┘
```

### Color Usage Patterns

| Context | Color Applied | Reasoning |
|---------|---------------|-----------|
| Page background | Off-white (#f8f9fb) | Softer than pure white, reduces eye strain |
| Headings | Dark navy (#323c4d) | Authority without harshness |
| Body text | Muted gray (#666e7d) | Comfortable reading, clear hierarchy |
| CTAs/Buttons | Deep navy (#1d2736) | High contrast, clear action |
| Tags/Badges | Light gray bg (#eff1f6) | Subtle categorization |
| Links | Primary color | Clear interactive indication |

---

## 📐 Typography System

### Font Selection

#### Inter Tight
- **Style**: Geometric sans-serif with tight letterspacing
- **Weight range**: 100-900
- **Why chosen**: 
  - Clean, modern aesthetic
  - Excellent readability at all sizes
  - Supports tight tracking for headlines
  - Professional without being boring

#### Geist (System)
- **Mono variant**: Used for code blocks
- **Sans variant**: Fallback for UI elements

### Type Scale Analysis

```
┌─────────────────────────────────────────────────────────┐
│ HEADING HIERARCHY                                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ H1 "AI Transformation Partner"                          │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━                          │
│ Desktop: 48px | Bold | Line-height: tight               │
│ Mobile:  30px | Bold                                    │
│                                                         │
│ H2 "Recent case studies"                                │
│ ━━━━━━━━━━━━━━━━━━━━━━                                  │
│ Desktop: 36px | Semibold                                │
│ Mobile:  24px | Semibold                                │
│                                                         │
│ H3 "Standard Draft"                                     │
│ ━━━━━━━━━━━━━━━━━                                       │
│ Desktop: 30px | Semibold                                │
│ Mobile:  20px | Semibold                                │
│                                                         │
│ H4 "Discovery & Strategy"                               │
│ ━━━━━━━━━━━━━━━━━                                       │
│ Desktop: 24px | Medium                                  │
│ Mobile:  18px | Medium                                  │
│                                                         │
│ Body Text                                               │
│ ─────────────                                           │
│ Size: 14-16px | Regular                                 │
│ Line-height: relaxed (1.5-1.6)                          │
│                                                         │
│ Caption                                                 │
│ ─────────                                               │
│ Size: 12-14px | Regular                                 │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Letter Spacing Strategy
```css
--tracking-tighter: -0.05em;  /* Headlines */
--tracking-tight: -0.025em;   /* Subheadings */
--tracking-normal: 0;         /* Body text */
--tracking-wide: +0.025em;    /* Uppercase labels */
--tracking-wider: +0.05em;    /* Tags, badges */
```

---

## 📦 Spacing & Layout

### Container System
```
┌─────────────────────────────────────────────────────────┐
│                    VIEWPORT                              │
│  ┌─────────────────────────────────────────────────┐    │
│  │              max-w-6xl (1152px)                 │    │
│  │  ┌─────────────────────────────────────────┐   │    │
│  │  │             CONTENT AREA                │   │    │
│  │  │         px-5 (20px padding)             │   │    │
│  │  └─────────────────────────────────────────┘   │    │
│  └─────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

### Section Padding Pattern
```
HERO:      pt-[140px] pb-[96px]  (desktop)
SECTIONS:  py-12 to py-24       (responsive)
CARDS:     p-4 to p-10          (size-dependent)
```

### Grid Systems Used

#### Case Studies (2-column)
```
┌──────────────────┬──────────────────────────────┐
│    CONTENT       │         IMAGE CAROUSEL       │
│   (5 columns)    │         (7 columns)          │
│                  │                              │
│  • Logo          │    ┌──────────────────────┐  │
│  • Title         │    │                      │  │
│  • Features      │    │     Demo Image       │  │
│  • CTA           │    │                      │  │
│                  │    └──────────────────────┘  │
└──────────────────┴──────────────────────────────┘
lg:grid-cols-12 with 5/7 split
```

#### Testimonials (3-column)
```
┌──────────────┬──────────────┬──────────────┐
│  CARD 1      │  CARD 2      │  CARD 3      │
│              │              │              │
│  [Image]     │  [Image]     │  [Image]     │
│              │              │              │
│  "Quote..."  │  "Quote..."  │  "Quote..."  │
│              │              │              │
│  [Logo]      │  [Logo]      │  [Logo]      │
│  Name        │  Name        │  Name        │
└──────────────┴──────────────┴──────────────┘
lg:grid-cols-3 with gap-8
```

#### Contact Section (1/3 + 2/3 split)
```
┌──────────┬─────────────────────────────────┐
│  FORM    │      INTERACTIVE PANEL          │
│          │                                 │
│  Name    │    ┌─────────────────────────┐  │
│  Email   │    │  Background Image       │  │
│  Message │    │  + Grid Pattern Overlay │  │
│          │    │                         │  │
│  [Submit]│    │  Testimonial Card       │  │
│          │    │  ← →  Navigation        │  │
│          │    └─────────────────────────┘  │
└──────────┴─────────────────────────────────┘
lg:grid-cols-3 (form takes 1, panel takes 2)
```

---

## 🎭 Visual Effects & Treatments

### Gradient Usage

#### Footer Background (Live Observation)
```css
/* Dramatic fade from white to black */
background: linear-gradient(
  to bottom,
  white 0%,
  white 20%,
  rgb(29 39 54 / 0.8) 22%,  /* Navy at 80% opacity */
  black 100%
);
```
**Visual Effect**: Creates a dramatic "falling into darkness" transition. The sharp edge at 20-22% creates visual separation from content while the navy layer provides brand cohesion before fading to black.

#### Blog Post Hero Image Overlay
```css
/* Dark gradient for text readability */
background: linear-gradient(
  to bottom,
  transparent 0%,
  rgba(0, 0, 0, 0.3) 100%
);
```
**Visual Effect**: Ensures white text remains readable over varied image content.

#### Placeholder Images (Cloudinary)
The site uses beautiful gradient placeholder images:
- **Primary gradient**: Blue → Teal → Yellow (diagonal)
- **Colors observed**: `#7eb8da` → `#9bc4a5` → `#d4b896`
- **Style**: Soft, organic color transitions with subtle noise texture

#### Marquee Edge Fades
```css
/* Left edge */
bg-gradient-to-r from-gray-50 via-gray-50/90 to-transparent

/* Right edge */  
bg-gradient-to-l from-gray-50 via-gray-50/90 to-transparent
```
Soft fade effect at carousel edges for seamless infinite scroll appearance.

#### Testimonial Card Background
```css
.testimonial-card-bg {
  background: linear-gradient(
    180deg,
    color-mix(in oklch, var(--color-card) 92%, var(--color-border) 8%) 0%,
    color-mix(in oklch, var(--color-card) 88%, var(--color-muted) 12%) 60%,
    color-mix(in oklch, var(--color-card) 85%, var(--color-muted) 15%) 100%
  );
}
```
Subtle top-to-bottom gradient adds depth without distraction.

### Blur Effects

#### Backdrop Blur (Live Observations)
Used throughout the site for depth and glassmorphism:

| Location | Blur Level | Visual Effect |
|----------|------------|---------------|
| Process cards | `backdrop-blur-lg` (16px) | Frosted glass over background images |
| Blog tag badges | `backdrop-blur-sm` (4px) | Subtle glass effect on hero |
| Back button | `backdrop-blur-sm` | Ghost button with depth |
| Footer CTA | `backdrop-blur-2xl` (40px) | Strong glass effect on dark bg |
| Testimonial panel | `backdrop-blur-md` (12px) | Content overlay effect |

```css
/* Glassmorphism recipe used throughout */
.glass-effect {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

#### Text Blur Animation (Hero)
```javascript
// Words animate from blurred to sharp
gsap.from(words, {
  filter: "blur(6px)",
  opacity: 0.5,
  y: 10,
  duration: 0.6,
  stagger: 0.06
});
```
**Visual Effect**: Creates a "emerging from fog" reveal that draws attention to the headline.

### Logo Marquee (Live Observations)

#### Visual Structure
```
┌─────────────────────────────────────────────────────────────────┐
│ ←fade→ [Standard Draft] [DEX] [Veerview] [Supplier HQ] ←fade→   │
│         grayscale     grayscale  COLOR!    grayscale            │
└─────────────────────────────────────────────────────────────────┘
```

#### Edge Fade Gradients
```css
/* Left edge mask */
.left-fade {
  background: linear-gradient(
    to right,
    #f8f9fb 0%,           /* Solid background */
    rgba(248,249,251,0.9),/* 90% opacity */
    transparent 100%
  );
  width: 48px (mobile) / 192px (desktop);
}

/* Right edge - mirror of left */
```

#### Logo Styling
```css
.client-logo {
  /* Default state */
  filter: grayscale(100%);
  opacity: 0.8;
  transition: all 300ms ease-in-out;
  max-height: 64px;
  object-fit: contain;
}

.client-logo:hover {
  /* Hover state - color reveal */
  filter: grayscale(0%);
  opacity: 1;
  filter: brightness(1.1);
}
```

#### Observed Logos
| Logo | Style | Notes |
|------|-------|-------|
| Standard Draft | Text-based | Clean sans-serif |
| DEX | Text-based | All caps, spaced |
| Veerview | Icon + Text | Green accent color |
| Supplier HQ | Icon + Text | House icon |
| WordOut | Text-based | "Out" in different weight |

#### Marquee Animation
- **Duration**: 40s per cycle (--duration: 40s)
- **Direction**: Right to left (continuous)
- **Gap**: 16px between logos (--gap: 1rem)
- **Repeat**: 4 copies for seamless loop
- **Pause**: Pauses on hover (pauseOnHover)

### Shadow Depth System
```
Level 0: No shadow (flat)
Level 1: shadow-2xs (subtle lift)
Level 2: shadow-xs (card default)
Level 3: shadow-sm (interactive elements)
Level 4: shadow-md (elevated cards)
Level 5: shadow-lg (modals, dropdowns)
Level 6: shadow-xl (popovers)
Level 7: shadow-2xl (high emphasis)
```

---

## 🔄 Animation Patterns

### Scroll-Triggered Reveals

#### Fade Up (Primary Pattern)
```
Start State:
  - opacity: 0
  - y: 50px (below final position)
  
End State:
  - opacity: 1
  - y: 0
  
Trigger: Element enters viewport at 80-90%
Duration: 0.8s
Easing: sine.out (smooth deceleration)
```

#### Staggered Children
```
┌─────┐  ┌─────┐  ┌─────┐
│  1  │  │  2  │  │  3  │
└──┬──┘  └──┬──┘  └──┬──┘
   │        │        │
   ▼        ▼        ▼
 0.0s     0.12s    0.24s
 
Each child animates 0.12s after previous
Creates "cascade" effect
```

#### Card Stack (Process Section)
```
SCROLL PROGRESS ──────────────────────────────▶

Card 1  ████████████░░░░░░░░  (visible → scale down → fade)
Card 2  ░░░░████████████░░░░  (revealed as 1 moves)
Card 3  ░░░░░░░░████████████  (revealed as 2 moves)
Card 4  ░░░░░░░░░░░░████████  (final card, no animation)

Animation per card:
- scale: 1.0 → 0.6
- rotationX: 0° → 15°
- z: 0 → -100px
- opacity: 1 → 0
```

### Micro-Interactions

#### Button Hover
```css
transition: all 0.2s ease;
hover:bg-primary/90    /* 10% lighter */
hover:shadow-md        /* Lift effect */
```

#### Card Image Zoom
```css
.group-hover\:scale-105 {
  transform: scale(1.05);
  transition-duration: 300ms;
}
```

#### Navigation Arrow Hover
```css
group-hover:scale-110  /* 10% larger */
transition-transform duration-300
```

### Navbar Design (Live Observations)

#### Desktop Layout
```
┌──────────────────────────────────────────────────────────────┐
│  🏠 Ionio        Home   About   Blog        🐙  [Work with us]│
│  └─ Logo         └─ Center nav ─┘           └─ Right section │
└──────────────────────────────────────────────────────────────┘
```

#### Visual Properties
- **Position**: Fixed, with `top-2` (8px from top)
- **Max-width**: 1152px (max-w-6xl), centered
- **Background**: Matches page background color
- **Border-radius**: Rounded-lg on container
- **Padding**: px-5 horizontal, py-4 vertical

#### Navigation Links
- **Font-size**: 14px (text-sm)
- **Color**: Muted foreground (`#666e7d`) 
- **Active/Hover**: Full foreground color
- **Spacing**: gap-6 between links

#### Scroll Behavior
```
┌─────────────────────────────────────────┐
│ Scroll Down → Header slides up (hides)  │
│ Scroll Up   → Header slides down (shows)│
│ At Top      → Always visible            │
│                                         │
│ Animation:                              │
│ - duration: 0.45s                       │
│ - ease: power2.out                      │
│ - transform: translateY(-headerHeight)  │
└─────────────────────────────────────────┘
```

#### Mobile Hamburger
- **Two lines** that animate to X on open
- **Transition**: 200ms for rotation
- **Color**: Foreground color

---

## 🖼 Image Treatments

### Aspect Ratios Used
```
┌────────────────────────────────────────┐
│ Hero Case Study Cards    1:1 (square) │
│ Testimonial Images       16:9 (video) │
│ Case Study Screenshots   4:3          │
│ About Page Gallery       Various      │
│   - Tall portraits       0.7:1        │
│   - Wide shots           1.1:1        │
│   - Square              0.8-0.9:1     │
└────────────────────────────────────────┘
```

### Border Radius
```css
rounded-md   → 6px   (buttons, inputs)
rounded-lg   → 11px  (cards, images)
rounded-2xl  → 16px  (large panels)
rounded-3xl  → 24px  (badges, pills)
rounded-4xl  → 32px  (process deliverables)
```

### Loading Strategy
```
Position 1-4:  loading="eager"  decoding="sync"
Position 5+:   loading="lazy"   decoding="async"
```

---

## 🧩 Component Design Patterns

### Badge/Pill Component (Live Observations)

#### Section Badge Styling
```
┌───────────────────────────────────────────┐
│  ✨ AI Strategy & Development             │
└───────────────────────────────────────────┘
```

**Visual Properties**:
- **Background**: Tag background color (`#eff1f6`)
- **Border-radius**: 24px (rounded-3xl) - full pill shape
- **Padding**: px-6 py-1 (~24px horizontal, 4px vertical)
- **Font**: 14px, medium weight
- **Color**: Tag text color (`#666e7d`)
- **Icon**: Optional leading icon (sparkles, pencil emoji)

#### Blog Tag Badges (on cards)
```css
/* Secondary variant */
.blog-tag {
  background: var(--secondary);
  color: var(--secondary-foreground);
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 6px;
}
```

#### Hero Tag Badges (on blog post hero)
```css
/* Glassmorphism variant on dark background */
.hero-tag {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  font-size: 12px;
  padding: 6px 16px;
  border-radius: 6px;
}
```

### Section Heading Anatomy
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  ┌──────────────────────┐                              │
│  │ ✨ AI Strategy       │  ← Badge (rounded-3xl, bg)   │
│  └──────────────────────┘                              │
│                                                         │
│  AI Transformation Partner                              │
│  ━━━━━━━━━━━━━━━━━━━━━━━━  ← Heading (semibold)         │
│                                                         │
│  We build, train, & deploy...  ← Description (muted)   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Testimonial Card Structure
```
┌─────────────────────────────────────┐
│ ┌─────────────────────────────────┐ │
│ │                                 │ │
│ │         PROJECT IMAGE           │ │  ← aspect-video
│ │                                 │ │
│ └─────────────────────────────────┘ │
│                                     │
│ "Ionio didn't disappear after      │
│  the MVP was built..."              │  ← Blockquote
│                                     │
│ ┌───────┐                          │
│ │ LOGO  │                          │  ← Company logo
│ └───────┘                          │
│ Ryan Samii                          │  ← Name (bold)
│ Founder & CEO                       │  ← Title (muted)
│                                     │
└─────────────────────────────────────┘
```

### Process Card Composition
```
┌──────────────────────────────────────────────────────────┐
│ ┌────────────────────────────────────────────────────┐  │
│ │  BACKGROUND IMAGE (full bleed)                     │  │
│ │                                                    │  │
│ │  ┌────────────────────────────────┐               │  │
│ │  │  FROSTED GLASS PANEL           │               │  │
│ │  │  backdrop-blur-lg              │               │  │
│ │  │  bg-white/20                   │               │  │
│ │  │                                │               │  │
│ │  │  Discovery & Strategy          │  ← H4         │  │
│ │  │  💡 Getting to Know...         │  ← Tagline    │  │
│ │  │                                │               │  │
│ │  │  We begin by diving deep...    │  ← Body       │  │
│ │  │                                │               │  │
│ │  │  ┌────────┐ ┌────────┐         │               │  │
│ │  │  │ Tag 1  │ │ Tag 2  │         │  ← Pills      │  │
│ │  │  └────────┘ └────────┘         │               │  │
│ │  └────────────────────────────────┘               │  │
│ │                                                 1  │  ← Step number
│ │                                              ───── │    (watermark)
│ └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

---

## 📱 Responsive Design Strategy

### Breakpoint Philosophy
```
Mobile First → Tablet → Desktop

sm: 640px   (mobile landscape)
md: 768px   (tablet)
lg: 1024px  (desktop)
xl: 1280px  (large desktop)
```

### Key Adaptations

#### Navigation
```
MOBILE                      DESKTOP
┌──────────────────┐       ┌──────────────────────────────────┐
│ [Logo]   [≡]     │       │ [Logo]  Home About Blog  [CTA]  │
└──────────────────┘       └──────────────────────────────────┘
       │                           │
       ▼                           ▼
  Full-screen menu            Inline nav links
  with focus trap             with hover states
```

#### Grids
```
MOBILE:  1 column (stacked)
TABLET:  2 columns (side-by-side)
DESKTOP: 3-4 columns (optimized density)
```

#### Typography Scaling
```
H1: 30px → 48px (60% increase)
H2: 24px → 36px (50% increase)
Body: 14px → 16px (14% increase)
```

#### Spacing Scaling
```
Section padding: py-12 → py-24 (100% increase)
Card padding: p-4 → p-10 (150% increase)
Grid gaps: gap-4 → gap-10 (150% increase)
```

---

## 🎯 UI States

### Button Styling (Live Observations)

#### Primary Button ("Talk to our founder", "Work with us")
```
┌─────────────────────────────────────────────────────────┐
│ VISUAL PROPERTIES                                       │
│ • Background: Deep navy (#1d2736)                       │
│ • Text: Pure white                                      │
│ • Border-radius: ~6px (rounded-md)                      │
│ • Padding: 8px 16px (h-9 px-4)                         │
│ • Font-size: 14px, medium weight                        │
│ • Shadow: Subtle xs shadow                              │
│                                                         │
│ HOVER STATE                                             │
│ • Background: Slightly lighter (#485261)                │
│ • Smooth transition (200ms)                             │
│                                                         │
│ FOCUS STATE                                             │
│ • 3px ring in ring color at 50% opacity                │
│ • No outline                                            │
└─────────────────────────────────────────────────────────┘
```

#### Outline Button ("View Case Studios")
```
┌─────────────────────────────────────────────────────────┐
│ VISUAL PROPERTIES                                       │
│ • Background: Transparent                               │
│ • Border: 1px solid (border color)                      │
│ • Text: Foreground color (dark)                         │
│ • Same border-radius and padding as primary             │
│                                                         │
│ HOVER STATE                                             │
│ • Background: Accent color (light gray)                 │
│ • Text: Accent foreground                               │
└─────────────────────────────────────────────────────────┘
```

#### Ghost Button ("Back to Blog")
```css
/* Used on dark backgrounds */
.ghost-on-dark {
  background: transparent;
  color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(4px);
}
.ghost-on-dark:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}
```

### Input States
```
DEFAULT:  border-gray-200
FOCUS:    border-primary ring-primary
INVALID:  ring-destructive/20 border-destructive
```

### Link States
```
DEFAULT:  text-primary
HOVER:    underline
FOCUS:    focus:ring-2 focus:ring-offset-2
```

---

## ✨ Unique Design Elements

### Footer "IONIO" Marquee
```css
font-size: clamp(64px, 12vw, 200px);

/* Outline text effect */
-webkit-text-stroke: 2px rgb(225,225,225,0.9);
text-shadow: 0 1px 2px rgba(225, 225, 225, 0.05);
color: rgb(0,0,0,0.09);
```
Creates a dramatic, semi-transparent brand watermark.

### Interactive Grid Pattern
SVG-based grid where individual cells respond to mouse hover:
- Transition in: 100ms
- Transition out: 1000ms (slow fade)
- Fill: gray-300/30 on hover

### Step Number Watermarks
Large numbers in process cards:
```css
font-size: clamp(60px, 10vw, 144px);
-webkit-text-stroke: 2px rgb(225,225,225,0.9);
color: rgb(0,0,0,0.09);
```
Creates depth hierarchy without visual clutter.

---

## 🔧 Technical Design Decisions

### Why OKLCH Colors?
- **Perceptually uniform**: Equal lightness values look equally light
- **Better gradients**: Smoother transitions without muddy midpoints
- **Future-proof**: CSS Color Level 4 standard
- **Wide gamut**: Supports P3 displays

### Why No Tailwind Config File?
Uses Tailwind v4's CSS-first configuration with `@theme inline` directive:
- CSS-native approach
- Faster build times
- Co-located with styles
- No JavaScript configuration needed

### Why GSAP over Framer Motion?
- **Complex scroll animations**: ScrollTrigger plugin
- **Text splitting**: SplitText for word/character animations
- **Pinning**: Built-in scroll pinning for card stack
- **Timeline control**: Sequencing complex animations
- **Performance**: Hardware-accelerated by default

---

## 📊 Design Metrics

### Performance Considerations
- Max container width: 1152px (prevents ultra-wide layouts)
- Image compression: All via Cloudinary CDN
- Font subsetting: Latin only
- Animation budget: <60ms per frame target

### Accessibility Scores Target
- Color contrast: WCAG AA minimum
- Touch targets: 44x44px minimum
- Focus indicators: Visible on all interactive elements
- Motion: Respects `prefers-reduced-motion`

---

## 📝 Form Design

### Input Styling
```css
/* Base input */
height: 36px (h-9)
border-radius: 6px (rounded-md)
border: 1px solid var(--input)
padding: 4px 12px (py-1 px-3)
font-size: 16px mobile, 14px desktop
shadow: shadow-xs

/* Focus state */
border-color: var(--ring)
ring: 3px var(--ring) at 50% opacity

/* Invalid state */
border-color: var(--destructive)
ring: 4px var(--destructive) at 20% opacity
```

### Form Field Pattern
```
┌─────────────────────────────────────────────────────────┐
│ Label (text-sm font-medium text-text-heading)          │
│ ┌─────────────────────────────────────────────────────┐ │
│ │  Placeholder text...                                │ │
│ │  (placeholder:text-muted-foreground)               │ │
│ └─────────────────────────────────────────────────────┘ │
│ Helper text or error (aria-describedby)                 │
└─────────────────────────────────────────────────────────┘
```

### Checkbox Design
```
┌───┬─────────────────────────────────────────┐
│ ☐ │  I accept the Terms                    │
└───┴─────────────────────────────────────────┘
     │
     └── text-xs sm:text-sm text-label
         Links: underline text-primary
```

---

## 🏗 Component Composition Patterns

### Data Slot Pattern
All UI components use `data-slot` attributes for styling hooks:
```tsx
<div data-slot="card">
  <div data-slot="card-header">
  <div data-slot="card-content">
  <div data-slot="card-footer">
</div>
```

This enables CSS selectors like:
```css
[data-slot="card"] > [data-slot="card-header"] {
  /* header-specific styles */
}
```

### Class Variance Authority (CVA)
Used for variant-based component styling:
```typescript
const buttonVariants = cva(
  "base-classes...",
  {
    variants: {
      variant: {
        default: "bg-primary...",
        outline: "border...",
        ghost: "hover:bg-accent...",
      },
      size: {
        default: "h-9 px-4",
        sm: "h-8 px-3",
        lg: "h-10 px-6",
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    }
  }
);
```

### Slot Component Pattern
Used with Radix UI Slot for polymorphic components:
```tsx
function Button({ asChild = false, ...props }) {
  const Comp = asChild ? Slot : "button";
  return <Comp {...props} />;
}

// Usage
<Button asChild>
  <Link href="/">Home</Link>
</Button>
```

---

## 🔮 Advanced Visual Techniques

### Color Mix Function
Used for subtle gradients:
```css
color-mix(in oklch, var(--color-card) 92%, var(--color-border) 8%)
```
Creates perceptually accurate color blending in OKLCH color space.

### Clamp for Fluid Typography
```css
.footer-slang {
  font-size: clamp(64px, 12vw, 200px);
}
```
Scales smoothly between 64px (min) and 200px (max) based on viewport width.

### WebKit Text Stroke
```css
-webkit-text-stroke: 2px rgb(225,225,225,0.9);
color: transparent;
```
Creates outlined text effect for decorative watermark numbers.

### Frosted Glass Effect
```css
backdrop-blur-lg      /* blur(16px) */
bg-white/20           /* 20% opacity white */
```
Modern glassmorphism treatment for overlays.

---

## 📋 Design System Summary

| Category | Key Values |
|----------|------------|
| **Primary Font** | Inter Tight |
| **Base Spacing** | 4px (0.25rem) |
| **Border Radius** | 11px (0.7rem) |
| **Primary Color** | #1d2736 (Deep Navy) |
| **Background** | #f8f9fb (Warm Off-white) |
| **Max Container** | 1152px (max-w-6xl) |
| **Mobile Breakpoint** | 768px |
| **Animation Library** | GSAP + ScrollTrigger |
| **Animation Duration** | 0.6-0.8s (standard) |
| **Animation Easing** | sine.out / power2.out |

---

*This design documentation captures the visual language, patterns, and decisions that define the Ionio landing site aesthetic.*

