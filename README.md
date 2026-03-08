# KINETIC — Advanced Web Animations

A production-ready React showcase demonstrating advanced animation techniques using **Framer Motion** and **GSAP**. Built with a strong aesthetic point-of-view: dark editorial, sharp typography, GPU-accelerated motion.

![KINETIC Preview](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=flat)
![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=flat)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite)

---

## ✦ Features

### Animation Techniques
- **GSAP Text Reveal** — Staggered line-by-line hero entrance via GSAP timeline
- **Framer Motion Scroll Animations** — Fade, slide, scale triggers using `whileInView`
- **3D Tilt Cards** — Mouse-tracked `rotateX/Y` with spring physics and glare overlay
- **GSAP Pinned Timeline** — ScrollTrigger-scrubbed sequenced step animation
- **Magnetic Hover** — Cursor-tracking magnetic pull via custom hook
- **Page Transitions** — AnimatePresence clip-path + blur transitions
- **Parallax** — `useScroll` + `useTransform` for multi-layer depth
- **Stagger Containers** — Orchestrated child animations with configurable delay
- **Marquee Ticker** — GSAP `xPercent` infinite loop
- **Spring Menus** — `layoutId`-powered filter pill animation
- **Micro Interactions** — Button press, hover gap, underline reveals

### Performance
- All animations use `transform` and `opacity` — zero layout shifts
- `will-change: transform` on animated elements
- `prefers-reduced-motion` support via Framer Motion's `useReducedMotion`
- Code-split via Vite's `manualChunks` (separate bundles for GSAP, Framer Motion)

### Accessibility
- Keyboard navigable with visible focus indicators
- All decorative elements are `aria-hidden`
- Motion disabled for users who prefer reduced motion
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`

---

## ✦ Tech Stack

| Library         | Version  | Purpose                              |
|----------------|----------|--------------------------------------|
| React           | 18.2     | UI framework                         |
| React Router    | 6.x      | Client-side routing + AnimatePresence|
| Framer Motion   | 11.x     | Declarative animations, spring physics|
| GSAP            | 3.12     | Timeline control, ScrollTrigger      |
| Lenis           | 1.x      | Smooth scroll (optional integration) |
| Vite            | 5.x      | Build tool, HMR                      |
| CSS Modules     | —        | Scoped component styling             |

---

## ✦ Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

```bash
git clone https://github.com/your-handle/advanced-animations
cd advanced-animations
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Production Build

```bash
npm run build
npm run preview
```

---

## ✦ Project Structure

```
advanced-animations/
│
├── public/
│   └── favicon.svg                  # Custom SVG favicon
│
├── src/
│   ├── animations/
│   │   └── variants.js              # Centralized Framer Motion variant library
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx           # Sticky nav, mobile menu, scroll-aware bg
│   │   │   └── Navbar.module.css
│   │   ├── Hero/
│   │   │   ├── Hero.jsx             # GSAP text reveal + parallax + scroll indicator
│   │   │   └── Hero.module.css
│   │   ├── Features/
│   │   │   ├── Features.jsx         # Sticky layout + GSAP marquee + card grid
│   │   │   └── Features.module.css
│   │   ├── Cards/
│   │   │   ├── AnimatedCards.jsx    # 3D tilt + glare + magnetic button
│   │   │   └── AnimatedCards.module.css
│   │   ├── Timeline/
│   │   │   ├── Timeline.jsx         # GSAP ScrollTrigger pinned timeline
│   │   │   └── Timeline.module.css
│   │   ├── Testimonials/
│   │   │   ├── Testimonials.jsx     # Parallax offset cards + stagger reveal
│   │   │   └── Testimonials.module.css
│   │   ├── Contact/
│   │   │   ├── Contact.jsx          # Animated form with focus states
│   │   │   └── Contact.module.css
│   │   ├── Footer/
│   │   │   ├── Footer.jsx           # Giant wordmark + social links
│   │   │   └── Footer.module.css
│   │   ├── PageTransition/
│   │   │   ├── PageTransition.jsx   # Shared page wrapper with enter/exit anim
│   │   │   └── PageTransition.module.css
│   │   └── index.js                 # Component barrel exports
│   │
│   ├── hooks/
│   │   ├── useReducedMotion.js      # Accessibility: prefers-reduced-motion
│   │   ├── useScrollProgress.js     # Scroll-linked transform values
│   │   ├── useMagneticEffect.js     # Cursor-tracking magnetic pull
│   │   └── useGSAPTimeline.js       # GSAP context management
│   │
│   ├── pages/
│   │   ├── Home.jsx                 # Full homepage composition
│   │   ├── Features.jsx             # Animation library demo grid
│   │   ├── Work.jsx                 # Filterable work showcase
│   │   └── ContactPage.jsx          # Contact page
│   │
│   ├── App.jsx                      # Router + AnimatePresence setup
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Global CSS variables + reset
│
├── index.html                       # HTML shell with Google Fonts
├── vite.config.js                   # Path aliases + chunk splitting
├── package.json
└── README.md
```

---

## ✦ Animation Architecture

### Variant System
All Framer Motion animations live in `src/animations/variants.js`. Import from there for consistency:

```js
import { fadeInUp, staggerContainer, viewportConfig } from '@animations/variants'
```

### GSAP Context Pattern
GSAP effects use `gsap.context()` for proper cleanup:

```js
useEffect(() => {
  const ctx = gsap.context(() => { /* animations */ }, containerRef)
  return () => ctx.revert() // cleanup on unmount
}, [])
```

### Custom Hooks
| Hook | Purpose |
|------|---------|
| `useReducedMotion` | Skip/simplify animations for accessibility |
| `useScrollProgress` | Scroll-linked transform values for any element |
| `useMagneticEffect` | Magnetic cursor-tracking for elements |
| `useGSAPTimeline` | Managed GSAP timeline with context cleanup |

---

## ✦ Design Decisions

- **Bebas Neue** — geometric display font for impact headings
- **DM Serif Display** — elegant italic serif for contrast moments
- **DM Mono** — monospaced for labels, tags, metadata
- **Manrope** — clean body font for readability
- **#e8ff47 acid yellow** — primary accent against dark backgrounds
- **CSS Modules** — scoped styles, no class conflicts, colocated with components

---

## ✦ License

MIT — free to use for portfolio and learning purposes.
