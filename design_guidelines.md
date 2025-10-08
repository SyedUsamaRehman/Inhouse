# Inhouse Design Guidelines

## Design Approach
**Reference-Based Approach** - Drawing inspiration from modern service marketplace aesthetics (Behance portfolios, Houzz, professional design studios) with emphasis on visual storytelling and credibility. The design balances professional trust-building with creative visual impact suitable for a construction/design services business.

## Core Design Principles
- **Visual Trust**: Use high-quality imagery and clean layouts to establish credibility
- **Guided Discovery**: Animations that progressively reveal services without overwhelming
- **Professional Warmth**: Balance corporate professionalism with approachable design
- **Service Clarity**: Clear visual distinction between different service offerings

## Color Palette

**Primary Colors:**
- Deep Charcoal: 220 15% 15% (primary backgrounds, text)
- Slate Blue: 220 20% 25% (secondary backgrounds)
- Pure White: 0 0% 100% (text on dark, clean sections)

**Brand Accent:**
- Warm Amber: 35 85% 55% (CTA buttons, key highlights, hover states)
- Soft Coral: 15 75% 65% (secondary accents, subtle highlights)

**Supporting Colors:**
- Light Gray: 220 15% 95% (light mode backgrounds)
- Medium Gray: 220 10% 60% (borders, dividers)

## Typography

**Font Families:**
- Primary: 'Inter' (headings, UI elements) - clean, modern, professional
- Secondary: 'Space Grotesk' (service titles, feature callouts) - distinctive, geometric
- Body: 'Inter' (all body text) - optimal readability

**Type Scale:**
- Hero Headline: 4xl to 6xl (bold, 700 weight)
- Section Headers: 3xl to 4xl (semibold, 600)
- Service Titles: 2xl to 3xl (medium, 500)
- Body Text: base to lg (regular, 400)
- Captions: sm (regular, 400)

## Layout System

**Spacing Primitives:**
Core spacing units: 4, 6, 8, 12, 16, 20, 24
- Micro spacing (gaps, padding): 4, 6
- Component spacing: 8, 12, 16
- Section spacing: 20, 24
- Vertical rhythm: py-16 (mobile), py-24 (desktop)

**Grid Structure:**
- Container: max-w-7xl with px-6 (mobile) to px-8 (desktop)
- Service Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Product Grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Content Sections: Single column max-w-4xl for text, multi-column for cards

## Component Library

**Navigation:**
- Sticky header with blur backdrop (backdrop-blur-md)
- Logo left, services dropdown center, CTA button right
- Mobile: Slide-in menu with service accordion

**Hero Section:**
- Full-width hero with high-quality background image (construction/design workspace)
- Overlay gradient: from-slate-900/80 to-slate-900/40
- Centered headline + subheading + dual CTA buttons
- Animated scroll indicator at bottom

**Service Cards:**
- Elevated cards with subtle shadow (shadow-lg)
- Icon at top (64px, Amber accent color)
- Service title + brief description
- "Learn More" link with arrow animation
- Hover: lift effect (translate-y-1) + shadow increase

**Product Cards:**
- Image-first layout with aspect-ratio-square
- Product name overlay on hover with gradient backdrop
- Price tag in top-right corner
- Quick view icon button on hover

**CTA Buttons:**
- Primary: Amber background with white text, rounded-lg
- Secondary: Outlined with Amber border, transparent bg with blur when on images
- Icon support (arrow-right for forward actions)

**Forms:**
- Floating labels for inputs
- Rounded-lg borders with focus ring (Amber)
- Dark mode: bg-slate-800 with light borders

## Animations

**Principle: Subtle & Purposeful** - Use sparingly for guidance, not decoration

**Landing Page Animations:**
- Fade-in on scroll for service cards (stagger delay: 100ms each)
- Parallax effect on hero image (slow scroll rate)
- Number counter animation for statistics/achievements
- Smooth slide-in for product carousel items

**Interaction Animations:**
- Button hover: Scale 1.02 + shadow increase (duration-200)
- Card hover: Translate-y lift + shadow (duration-300)
- Page transitions: Fade + slight slide (duration-500)
- Service icon pulse on hover (subtle scale animation)

**Performance Note:** Use CSS transforms and opacity only for 60fps animations

## Images

**Hero Section:**
- Large hero image: Modern office/workshop with Inhouse services in action (blueprint table, design tools, construction materials visible)
- Dimensions: 1920x1080 minimum, optimized WebP format
- Overlay: Dark gradient for text legibility

**Service Pages:**
- Each service: Dedicated hero image showcasing that specific service
- Signboard: Professional signage installations
- Printing: High-quality printed materials close-up
- Interior Design: Elegant interior spaces
- Construction: Active construction/renovation site
- Cladding: Modern building facades

**Product Section:**
- Product photography: Clean white backgrounds or lifestyle contexts
- Consistent aspect ratios across all product images
- Hover: Zoom effect (scale-105)

**Supporting Imagery:**
- Team photo in About/Trust section
- Client project before/after comparisons
- Process visualization graphics

## Page-Specific Guidelines

**Landing Page Sections (in order):**
1. Hero with dynamic headline
2. Services grid with animated cards (5 services)
3. Featured products carousel
4. Stats/achievements counter
5. Client testimonials slider
6. CTA section
7. Footer with service links

**Service Pages:**
- Hero specific to service
- Service description (2-column: text + supporting image)
- Sub-services breakdown (for Printing Services)
- Gallery of past projects
- Related products
- Contact CTA

**Products Page:**
- Filter sidebar (categories, price range)
- Product grid with hover previews
- Quick view modal
- Sort options (newest, price, popularity)

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (single column, stacked layout)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full multi-column layouts)

**Mobile Optimizations:**
- Hamburger menu with full-screen overlay
- Service cards stack vertically
- Product grid: 2 columns max
- Larger touch targets (min 44px)
- Reduced animation complexity