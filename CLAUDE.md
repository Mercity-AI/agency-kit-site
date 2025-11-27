# Ionio Agency Kit - Codebase Analysis & Documentation

> **Comprehensive technical documentation for the Ionio landing site**  
> Last updated: November 2025  
> *Analysis includes live site visual inspection*

---

## 🔍 Quick Reference

| Aspect | Value |
|--------|-------|
| **Framework** | Next.js 15.5.2 (App Router) |
| **Styling** | Tailwind CSS v4 + OKLCH colors |
| **Animations** | GSAP + ScrollTrigger |
| **Components** | Radix UI + shadcn pattern |
| **Dev Server** | `npm run dev` → localhost:3000 |
| **Package Manager** | Bun (lockfile: bun.lockb) |

---

## 📦 Project Overview

### Identity
- **Name**: Ionio (Agency/Studio Landing Site)
- **Type**: Marketing/Landing page for an AI consulting & development agency
- **Domain Focus**: AI Strategy, ML Engineering, LLM Development, Custom AI Solutions

### Core Purpose
A modern, animated landing site designed to showcase Ionio's AI transformation services, case studies, testimonials, and facilitate client contact. The site emphasizes visual storytelling through smooth animations and a clean, professional aesthetic.

---

## 🛠 Technology Stack

### Core Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15.5.2 | React framework with App Router |
| React | 19.1.0 | UI library |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | v4 | Utility-first CSS |

### Build & Development
| Tool | Version | Purpose |
|------|---------|---------|
| Turbopack | Built-in | Development bundler (via `next dev --turbopack`) |
| Biome | 1.9.4 | Linting & formatting (replaces ESLint + Prettier) |
| Bun | - | Package manager (lockfile: `bun.lockb`) |

### Animation & Motion
| Library | Version | Purpose |
|---------|---------|---------|
| GSAP | @gsap/react ^2.1.2 | Primary animation library |
| ScrollTrigger | GSAP plugin | Scroll-based animations |
| SplitText | GSAP plugin | Text reveal animations |
| tw-animate-css | ^1.3.8 | CSS animation utilities |

### UI Component Libraries
| Library | Purpose |
|---------|---------|
| Radix UI | Headless accessible components (20+ primitives) |
| shadcn/ui pattern | Component architecture following shadcn conventions |
| Lucide React | Icon system |
| Embla Carousel | Carousel/slider functionality |

### Content & MDX
| Library | Purpose |
|---------|---------|
| gray-matter | Frontmatter parsing |
| unified/remark/rehype | Markdown processing pipeline |
| rehype-pretty-code | Syntax highlighting |
| remark-gfm | GitHub Flavored Markdown support |

### Form & Validation
| Library | Purpose |
|---------|---------|
| react-hook-form | Form state management |
| @hookform/resolvers | Validation resolvers |
| zod | Schema validation |

---

## 📁 Project Architecture

```
agency-kit-site/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout (fonts, navbar, footer)
│   ├── page.tsx                 # Homepage
│   ├── globals.css              # Global styles + CSS variables
│   ├── about/                   # About page route
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── blog/                    # Blog section
│       ├── layout.tsx
│       ├── page.tsx             # Blog listing
│       └── [slug]/              # Dynamic blog post route
│           └── page.tsx
├── components/
│   ├── custom/                  # Application-specific components
│   │   ├── AnimatedBlogContent.tsx
│   │   ├── AnimatedHeroSection.tsx
│   │   ├── AnimatedMainContent.tsx
│   │   ├── BackButton.tsx
│   │   ├── Footer.tsx
│   │   ├── ImageCarousel.tsx
│   │   ├── Navbar.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── SocialShareButtons.tsx
│   │   └── TableOfContents.tsx
│   ├── landing/                 # Landing page sections
│   │   ├── CaseStudiesSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProcessSection.tsx
│   │   └── TestimonialSection.tsx
│   ├── magicui/                 # Special effect components
│   │   ├── interactive-grid-pattern.tsx
│   │   └── marquee.tsx
│   └── ui/                      # Base UI components (shadcn-style)
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── badge.tsx
│       ├── carousel.tsx
│       └── ... (20+ components)
├── content/                     # MDX blog content
│   └── optimize-lora-qlora.mdx
├── data/                        # Static data
│   ├── blogData.ts
│   └── caseStudies.ts
├── hooks/                       # Custom React hooks
│   └── use-mobile.ts
├── lib/                         # Utility functions & configs
│   ├── blog.ts                  # Blog post processing
│   ├── GSAPAnimations.ts        # GSAP effect definitions
│   ├── markdownLoader.ts
│   ├── metadata.ts              # SEO metadata generators
│   └── utils.ts                 # cn() helper + date formatting
└── public/                      # Static assets
```

---

## 🎨 Design System

### Typography

#### Font Stack
```css
/* Primary Font */
--font-Inter: "Inter Tight", sans-serif;

/* System Fonts */
--font-sans: var(--font-geist-sans);
--font-mono: var(--font-geist-mono);
```

#### Heading Scale (Responsive)
| Class | Mobile | Tablet | Desktop |
|-------|--------|--------|---------|
| `.text-h1` | 3xl (30px) | 5xl (48px) | 5xl (48px) |
| `.text-h2` | 2xl (24px) | 4xl (36px) | 3xl (30px) |
| `.text-h3` | xl (20px) | 3xl (30px) | 3xl (30px) |
| `.text-h4` | lg (18px) | 2xl (24px) | 2xl (24px) |
| `.text-h5` | base (16px) | xl (20px) | xl (20px) |
| `.text-h6` | sm (14px) | lg (18px) | - |

### Color System (OKLCH-based)

#### Light Theme
```css
--background: oklch(0.9816 0.0017 247.839);     /* Near white with slight blue tint */
--foreground: oklch(0.3695 0.0381 260.5001);    /* Dark blue-gray */
--primary: rgb(29, 39, 54);                      /* Deep navy */
--primary-hover: rgb(72, 82, 97);                /* Lighter navy */
--text-heading: rgb(50, 60, 77);                 /* Heading color */
--text-label: rgb(102, 110, 125);                /* Muted text */
--text-tag-bg: rgb(239, 241, 246);               /* Tag background */
```

#### Semantic Colors
- `--destructive`: Error/danger states
- `--muted`: Subdued backgrounds
- `--accent`: Interactive highlights
- `--ring`: Focus ring color

### Spacing & Sizing
```css
--spacing: 0.25rem;  /* Base spacing unit (4px) */
--radius: 0.7rem;    /* Base border radius (~11px) */
```

### Shadow System (Layered)
```css
--shadow-2xs: 0px 2px 4px 0px hsl(0 0% 0% / 0.05);
--shadow-xs:  0px 2px 4px 0px hsl(0 0% 0% / 0.05);
--shadow-sm:  0px 2px 4px 0px hsl(0 0% 0% / 0.1), 0px 1px 2px -1px hsl(0 0% 0% / 0.1);
--shadow-md:  0px 2px 4px 0px hsl(0 0% 0% / 0.1), 0px 2px 4px -1px hsl(0 0% 0% / 0.1);
--shadow-lg:  0px 2px 4px 0px hsl(0 0% 0% / 0.1), 0px 4px 6px -1px hsl(0 0% 0% / 0.1);
--shadow-xl:  0px 2px 4px 0px hsl(0 0% 0% / 0.1), 0px 8px 10px -1px hsl(0 0% 0% / 0.1);
```

---

## ⚡ Animation System

### GSAP Effects Registry (`lib/GSAPAnimations.ts`)

The project defines three custom GSAP effects:

#### 1. `fadeUp`
Basic fade-up animation without scroll trigger.
```typescript
gsap.effects.fadeUp(target, {
  duration: 0.8,      // Animation duration
  yOffset: 50,        // Starting Y offset
  ease: "sine.out",   // Easing function
  delay: 0,           // Start delay
  stagger: 0          // Stagger between elements
});
```

#### 2. `fadeUpOnScroll`
Scroll-triggered fade-up animation.
```typescript
gsap.effects.fadeUpOnScroll(target, {
  start: "top 90%",   // ScrollTrigger start position
  duration: 0.8,
  yOffset: 50,
  once: true,         // Only animate once
  markers: false      // Debug markers
});
```

#### 3. `staggerFadeUpOnScroll`
Staggered children animation on scroll.
```typescript
gsap.effects.staggerFadeUpOnScroll(container, {
  stagger: 0.12,                    // Delay between children
  childSelector: ".card",           // Optional selector for children
  start: "top 85%",
  duration: 0.7
});
```

### Hero Text Animation (SplitText)
```typescript
SplitText.create(headingElement, {
  type: "lines, words",
  mask: "lines",
  autoSplit: true,
  onSplit(self) {
    return gsap.from(self.words, {
      duration: 0.6,
      y: 10,
      opacity: 0.5,
      filter: "blur(6px)",
      autoAlpha: 0,
      stagger: 0.06,
    });
  },
});
```

### Marquee Animation (CSS)
```css
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-100% - var(--gap))); }
}
```

### Process Section Card Stack
The ProcessSection uses a unique "card stacking" effect where cards:
1. Pin to the viewport during scroll
2. Scale down, rotate, and fade as user scrolls
3. Reveal the next card beneath

```typescript
tl.to(slide, {
  scale: 0.6,       // Desktop scale
  z: -100,          // Z-axis depth
  rotationX: 15,    // 3D rotation
  opacity: 0,
  duration: 0.7,
  ease: "power2.inOut"
});
```

---

## 🌐 Site Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Homepage | Hero, Case Studies, Process, Testimonials, Contact |
| `/about` | About | Our Story, Workplace, Statistics |
| `/blog` | Blog Listing | Top Picks, Filterable blog grid |
| `/blog/[slug]` | Blog Post | MDX content with TOC |

---

## 📄 Page Structure

### Homepage (`/`)
```
┌─────────────────────────────────────┐
│           NAVBAR (Fixed)            │
├─────────────────────────────────────┤
│                                     │
│           HERO SECTION              │
│  - Badge: "AI Strategy..."          │
│  - H1: Main headline                │
│  - Description (sr-only)            │
│  - CTAs: Primary + Outline          │
│  - Logo Marquee (grayscale logos)   │
│  - Case Study Carousel              │
│                                     │
├─────────────────────────────────────┤
│                                     │
│       CASE STUDIES SECTION          │
│  - Section heading                  │
│  - 3 Case study cards               │
│    - Logo + Description             │
│    - Feature list                   │
│    - Image carousel                 │
│                                     │
├─────────────────────────────────────┤
│                                     │
│         PROCESS SECTION             │
│  - "How We Bring Ideas to Life"     │
│  - 4 Stacking process cards         │
│    1. Discovery & Strategy          │
│    2. Planning & Wireframes         │
│    3. Design & Development          │
│    4. Launch & Growth               │
│                                     │
├─────────────────────────────────────┤
│                                     │
│       TESTIMONIAL SECTION           │
│  - "Meet our happy clients"         │
│  - Testimonial grid (3 columns)     │
│  - Statistics row                   │
│    - 120+ projects                  │
│    - 50+ clients                    │
│    - $50k+ MRR                      │
│                                     │
├─────────────────────────────────────┤
│                                     │
│         CONTACT SECTION             │
│  - Contact form (left)              │
│    - Name, Email, Message           │
│    - Terms checkbox                 │
│  - Interactive testimonial          │
│    carousel (right)                 │
│  - Grid pattern background          │
│                                     │
├─────────────────────────────────────┤
│           FOOTER                    │
│  - Hero image                       │
│  - "IONIO" marquee text             │
│  - Contact info grid                │
│  - Resources & Social links         │
└─────────────────────────────────────┘
```

### Blog Page (`/blog`)
- Hero with animated heading
- "Top Picks" section (3 featured posts)
- "Research/Blogs" section with tag filtering
- Grid layout (3 columns desktop)

### Blog Post (`/blog/[slug]`)
- Full-bleed hero image with metadata
- Two-column layout:
  - Left: Sticky Table of Contents
  - Right: MDX content with prose styling
- Animated content reveal

### About Page (`/about`)
- "Our Story" narrative section
- Image gallery with masonry-style layout
- "Our Workplace" culture section
- Statistics grid (5 metrics)

---

## 🧩 Key Components

### `SectionHeading`
Reusable section header component with:
- Badge text with optional icon
- Heading (h1-h6, configurable)
- Description (can be sr-only)
- Size variants: `sm`, `md`, `lg`, `xl`
- Alignment: `left`, `center`, `right`
- forwardRef for GSAP animations

### `Navbar`
- Fixed position with scroll hide/show behavior
- Skip to main content link (a11y)
- Logo + navigation links
- GitHub link + CTA button
- Mobile hamburger menu with focus trap
- Keyboard navigation support

### `Marquee`
CSS-based infinite scroll marquee:
- Configurable direction (horizontal/vertical)
- Reversible
- Pause on hover
- Customizable repeat count

### `InteractiveGridPattern`
SVG-based grid that responds to mouse hover:
- Each cell highlights on hover
- Creates subtle ambient interactivity
- Used in ContactSection background

### `TableOfContents`
Auto-generated from MDX content:
- Parses h1-h6 headings
- Active section tracking
- Smooth scroll navigation
- Responsive nested indentation

---

## 📊 Data Models

### CaseStudy
```typescript
interface CaseStudyType {
  main_image_src: string;
  project_title: string;
  logo_src: string;
  description: string;
  features: string[];
  case_study_link: string;
  name: string;
  demo_images: string[];
  project_link?: string | null;
  test_img?: string;
  testimonial?: string;
  founder_name?: string;
  position?: string;
}
```

### Blog Post Metadata
```typescript
type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  tag?: string[];
  publishedBy?: string;
};
```

---

## 🔍 SEO & Metadata

### Metadata Architecture (`lib/metadata.ts`)

The site uses a hierarchical metadata system:

1. **Site Config** - Global defaults
2. **Page Metadata** - Per-page overrides
3. **Blog Post Metadata** - Dynamic generation

### Features
- OpenGraph tags for social sharing
- Twitter Card support
- JSON-LD structured data for:
  - Organization schema
  - BlogPosting schema
- Canonical URLs
- Robots configuration
- Google verification support

### Example Blog Post Schema
```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "...",
  "datePublished": "2024-06-18",
  "author": { "@type": "Person", "name": "Ionio Team" },
  "publisher": { "@type": "Organization", "name": "Ionio" }
}
```

---

## ♿ Accessibility Features

### Implemented
- Skip to main content link
- Semantic HTML structure (`<main>`, `<nav>`, `<article>`, etc.)
- ARIA labels and roles throughout
- Focus management in mobile menu
- Keyboard navigation support
- Screen reader-only text (`.sr-only`)
- `aria-live` regions for dynamic content
- Proper heading hierarchy
- Focus visible states

### Form Accessibility
- Label associations
- `aria-required` attributes
- `aria-describedby` for helper text
- Error state handling

---

## 🚀 Performance Considerations

### Image Optimization
- Cloudinary CDN for all images
- `loading="lazy"` for below-fold images
- `loading="eager"` for critical images
- `decoding="async"` for non-critical
- Grayscale + color filter for logo marquee

### Code Splitting
- Next.js automatic code splitting
- Dynamic imports where applicable
- `"use client"` directives for interactive components

### Animation Performance
- `will-change: transform` for animated headers
- Hardware-accelerated transforms
- ScrollTrigger cleanup in useEffect return

---

## 📝 Content Management

### MDX Blog System
1. MDX files in `/content/` directory
2. Frontmatter parsed with gray-matter
3. Markdown → HTML via unified pipeline:
   ```
   remarkParse → remarkGfm → remarkRehype → 
   rehypePrettyCode → rehypeStringify
   ```
4. Syntax highlighting with `min-light` / `min-dark` themes
5. Line numbers in code blocks
6. Static generation with `generateStaticParams`

---

## 🔧 Development Scripts

```json
{
  "dev": "next dev --turbopack",
  "build": "next build --turbopack",
  "start": "next start",
  "lint": "biome check .",
  "lint:fix": "biome check --write .",
  "format": "biome format --write .",
  "check": "biome check --write .",
  "check:ci": "biome ci ."
}
```

---

## 🪝 Custom Hooks

### `useIsMobile`
A responsive breakpoint hook for detecting mobile viewports.

```typescript
const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined);
  
  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
```

**Features**:
- Uses `matchMedia` API for performance
- Listens for resize events
- Returns `false` on SSR (undefined → false)

---

## 🎠 Carousel System

The site uses **Embla Carousel** for all sliding content:

### Implementation
```typescript
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

<Carousel
  opts={{ align: "start", loop: true }}
  plugins={[Autoplay({ delay: 4000 })]}
>
```

### Features
- **Autoplay**: 4 second interval with pause on interaction
- **Keyboard navigation**: Arrow keys for navigation
- **Accessibility**: `aria-roledescription="carousel"`, slide announcements
- **Context-based API**: `useCarousel()` hook for controls
- **Responsive basis**: `md:basis-1/2 lg:basis-1/4` for grid layouts

---

## 🎯 Key Design Decisions

1. **Tailwind v4** - Using the latest CSS-first configuration with `@theme` directive
2. **OKLCH Colors** - Perceptually uniform color space for better color relationships
3. **GSAP over Framer Motion** - More control for complex scroll animations
4. **Biome over ESLint** - Faster, unified linting and formatting
5. **Radix UI** - Unstyled, accessible primitives for custom design
6. **App Router** - Next.js 14+ patterns with layouts and server components

---

## 📈 Future Considerations

Based on the codebase structure, potential enhancements could include:
- Dark mode toggle (CSS variables are set up for it)
- Blog categories/search functionality
- Case study detail pages
- Contact form backend integration
- Newsletter subscription
- Multi-language support
- CMS integration for blog content

---

*This documentation was generated through comprehensive codebase analysis of the Ionio Agency Kit landing site.*

