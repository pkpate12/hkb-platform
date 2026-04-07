# HKB Hotel Group — Project Memory

> Hand this file to the next Claude session at the start of every conversation.
> It is the single source of truth for stack, design system, architecture, and rules.

---

## 1. Project Stack

| Layer | Technology | Version | Notes |
|---|---|---|---|
| Framework | Next.js | 16.2.2 | App Router, RSC by default |
| Language | TypeScript | Strict | `@/` alias maps to project root |
| Styling | Tailwind CSS | v4 | **No `tailwind.config.ts`** — all tokens live in `app/globals.css` via `@theme inline {}` |
| Animation | Framer Motion | Latest | Used for Ken Burns carousel + news grid filter transitions |
| Fonts | next/font/google | — | `Playfair_Display` + `Inter` loaded in `app/layout.tsx`, injected as CSS vars |
| Icons | lucide-react | 1.7.0 | ⚠️ Does NOT export `Linkedin` or `Twitter` — use inline SVG paths instead |
| React | 19.2.4 | — | Server Components are the default; add `'use client'` only when needed |
| Images | next/image | — | Remote hostname `images.unsplash.com` configured in `next.config.ts` |

### Critical Tailwind v4 Rule
There is **no** `tailwind.config.ts`. Every design token is defined inside `app/globals.css`:
```css
@import "tailwindcss";

@theme inline {
  --color-hkb-gold: #C5A059;
  /* ... all other tokens */
}
```
Tailwind v4 auto-generates `bg-hkb-gold`, `text-hkb-gold`, `border-hkb-gold` etc. from `--color-hkb-*` variables.

---

## 2. Design DNA

### Core Brand Colors
```
hkb-black:        #050505   ← page background, always
hkb-gold:         #C5A059   ← primary brand accent
hkb-gold-hover:   #D4B06A   ← hover state for gold
hkb-gold-error:   #D4A054   ← error/warning gold variant
hkb-bg-card:      #121212   ← card backgrounds
hkb-bg-elevated:  #0B0C10   ← modals, overlays
hkb-bg-hover:     #0A111F   ← row hover state
```

### Text Color Scale
```
hkb-text:         #FFFFFF              ← primary headings
hkb-text-body:    #94A3B8              ← body copy (slate-400)
hkb-text-muted:   rgba(255,255,255,0.60)
hkb-text-dim:     rgba(255,255,255,0.50)
hkb-text-faded:   rgba(255,255,255,0.40)
hkb-text-ghost:   rgba(255,255,255,0.35)
hkb-text-whisper: rgba(255,255,255,0.30)
```

### Border Colors
```
hkb-border-subtle:  rgba(255,255,255,0.08)
hkb-border-divider: #1F2937
hkb-border-light:   rgba(255,255,255,0.15)
```

### Shadows
```
shadow-gold-hover:  0 8px 30px rgba(197, 160, 89, 0.25)
shadow-gold-large:  0 16px 48px rgba(197, 160, 89, 0.30)
shadow-gold-card:   0 16px 48px rgba(197, 160, 89, 0.08)
shadow-white-hover: 0 8px 30px rgba(255, 255, 255, 0.06)
shadow-white-large: 0 12px 40px rgba(255, 255, 255, 0.06)
```

### Typography
- **Serif / Display:** `font-display` → `Playfair Display, Georgia, serif` — all headlines, pull quotes, brand name
- **Sans / Body:** `font-sans` → `Inter, system-ui, sans-serif` — all body copy, labels, UI text
- **Headlines:** Always `font-display font-bold italic` or `font-display font-bold` (non-italic for page h1s)
- **Eyebrows:** `font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em]`

### Shape Language
**Sharp 90-degree corners everywhere.** `rounded-none` is the default.
- No `rounded-*` on buttons, cards, inputs, badges, or image containers
- Buttons: `rounded-none border-none`
- Input fields: underline-only style (no border box), `bg-transparent border-b`
- All hover states use border/color transitions, never border-radius changes

### Page Margins
- Horizontal page padding: `px-[120px]` (matches `--spacing-page-margin: 120px`)
- Section top padding: `pt-[120px]` or `pt-[160px]`
- Section bottom padding: `pb-[160px]`
- Fixed nav offset for page content: `pt-[200px]` to `pt-[220px]`

---

## 3. Global CSS Classes (Pseudo-element Patterns)

These live in `app/globals.css` and CANNOT be expressed in JSX. Apply the class name to the element:

```
.ecosystem-row::before      → 3px gold left bar, scaleY 0→1 on hover
.news-card::before          → 2px gold top line, scaleX 0→1 on hover (used on home NewsSection)
.hkb-hero-gradient          → bottom-up gradient overlay for hero images
.hkb-hook-glow::before      → radial ambient gold glow (ContactHook section)
.leadership-img-col::after  → right-edge fade gradient on image columns
.portfolio-tab::after       → bottom underline scaleX reveal on active tab
.hkb-story-image::before    → top-left gold corner accent (About OurStory)
.hkb-story-image::after     → bottom-right gold corner accent
.hkb-team-photo::after      → bottom 80px gradient on team card photos
.article-drop-cap::first-letter → Playfair 72px float-left gold drop cap
```

### Scroll Reveal
- CSS class `.reveal` → `opacity: 0; transform: translateY(28px)`
- Class `.reveal.is-visible` → `opacity: 1; transform: translateY(0)`
- Client component `components/effects/ScrollReveal.tsx` wraps children, attaches IntersectionObserver (threshold: 0.12, rootMargin: '0px 0px -40px 0px'), adds `is-visible` once, then disconnects

---

## 4. Built Routes — Current Status

| Route | Status | Page File | Notes |
|---|---|---|---|
| `/` | ✅ Complete | `app/page.tsx` | HeroSlider, Ecosystem, Portfolio, News, Leadership, ContactHook |
| `/about` | ✅ Complete | `app/about/page.tsx` | AboutHero, OurStory, CharitableSection, TeamGrid |
| `/portfolio` | ✅ Complete | `app/portfolio/page.tsx` | PortfolioHero, BrandGrid, PropertyGrid, InteractiveMap |
| `/news` | ✅ Complete | `app/news/page.tsx` | NewsHero (featured), NewsGrid (filter + cards), NewsletterStrip |
| `/news/[slug]` | ✅ Complete | `app/news/[slug]/page.tsx` | Dynamic article route — all 7 articles have slug + body |
| `/contact` | ✅ Complete | `app/contact/page.tsx` | Centered form, underline inputs, gold CTA, thank-you state |
| `/ecosystem` | ❌ Not built | — | Next to build |

---

## 5. Component Architecture

```
app/
  globals.css           ← ALL design tokens + keyframes + pseudo-element classes
  layout.tsx            ← Loads fonts (Playfair_Display, Inter), sets CSS vars
  page.tsx              ← Home route (server component)
  about/page.tsx
  portfolio/page.tsx
  news/page.tsx
  news/[slug]/page.tsx
  contact/page.tsx

components/
  layout/
    Navbar.tsx          ← 'use client', usePathname() for active state
    Footer.tsx          ← Server, 5-col layout, inline SVG social icons

  home/
    HeroSlider.tsx      ← 'use client', Ken Burns carousel, autoplay
    EcosystemSection.tsx
    PortfolioSection.tsx ← 'use client', tab-switched background slides
    NewsSection.tsx     ← Server, 3-col grid using ui/NewsCard
    LeadershipSection.tsx
    ContactHook.tsx     ← Server, .hkb-hook-glow ambient glow

  about/
    AboutHero.tsx       ← Vision/Mission 2-col grid
    OurStory.tsx        ← 3 alternating segments, .hkb-story-image corners
    CharitableSection.tsx
    TeamGrid.tsx        ← 8 members, stagger delay

  portfolio/
    PortfolioHero.tsx   ← 'use client', Framer Motion Ken Burns
    BrandGrid.tsx       ← Server, sticky category headers
    PropertyGrid.tsx    ← Server
    InteractiveMap.tsx  ← 'use client', SVG map, dot filter, tooltip

  news/
    NewsHero.tsx        ← Featured article 2-col (image + content panel)
    NewsGrid.tsx        ← 'use client', category filter, Framer Motion grid
    NewsPageCard.tsx    ← Card with gold bottom accent line on hover
    NewsletterStrip.tsx ← Email subscribe strip
    ArticleHero.tsx     ← Full-width 600px hero, back link, overlay
    ArticleHeader.tsx   ← Centered headline, gold divider, byline
    ArticleBody.tsx     ← Single col max-w-[720px], renderBlock() switch
    RelatedArticles.tsx ← 3-col grid, filters out current slug

  contact/
    ContactForm.tsx     ← 'use client', useState form + thank-you toggle

  effects/
    ScrollReveal.tsx    ← 'use client', IntersectionObserver wrapper

  ui/
    NewsCard.tsx        ← Home page news card (dark bg, .news-card class)
    PropertyCard.tsx    ← Portfolio property card (pure CSS hover)
    TeamCard.tsx        ← About team card with LinkedIn hover

constants/
  properties.ts         ← CAROUSEL_SLIDES, BRAND_CATEGORIES, RESIDENTIAL_PROPERTIES,
                           COMMERCIAL_PROPERTIES, MAP_DOTS, MAP_FILTERS, MAP_STATS
  news.ts               ← NewsArticle interface, BodyBlock type, FEATURED_ARTICLE,
                           NEWS_ARTICLES (6), NEWS_FILTERS, ALL_ARTICLES
```

---

## 6. Ken Burns Carousel Logic

**Problem:** CSS animation on `.active img` does NOT restart when switching slides because the element stays in the DOM.

**Solution (both HeroSlider and PortfolioHero):** Use Framer Motion with a `key` prop that changes when a slide becomes active — React remounts the element, restarting the animation from `scale: 1`:

```tsx
<motion.div
  key={i === current ? `kb-active-${i}` : `kb-idle-${i}`}
  initial={{ scale: 1 }}
  animate={i === current ? { scale: 1.06 } : { scale: 1 }}
  transition={{ duration: 10, ease: [0.25, 0.46, 0.45, 0.94] }}
>
  <Image ... />
</motion.div>
```

Slides themselves cross-fade via `opacity` (not `display: none`): `style={{ opacity: i === current ? 1 : 0 }}`.

**Label fade:** `setLabelVisible(false)` → 350ms setTimeout → update text → `setLabelVisible(true)`. Opacity + translateY via inline style transition.

**TypeScript gotcha:** `useState(CAROUSEL_SLIDES[0].label)` with `as const` array infers a literal type. Fix: `useState<string>(CAROUSEL_SLIDES[0].label)`.

---

## 7. Interactive SVG Map Logic

**File:** `components/portfolio/InteractiveMap.tsx`

**Architecture:**
- State: `activeFilter: MapCategory` ('all' | 'Hospitality' | 'Residential' | 'Commercial') + `tooltip` (visible, dot, x, y)
- Map: inline SVG `viewBox="0 0 960 600"` with hand-drawn US state polygons as `<path>` elements
- Dots: absolutely positioned `<button>` elements using `top: {dot.top}%` and `left: {dot.left}%` — percentages of the 960×600 viewBox, NOT pixel values
- Pulse ring: `<span>` inside each button with `animation: dotPulse 3s ease-in-out infinite` (keyframe defined in globals.css)
- Filter visibility: `opacity: isVisible ? 1 : 0` + `pointerEvents: isVisible ? 'auto' : 'none'`
- Tooltip position: `getBoundingClientRect()` on the canvas `ref` to get relative x/y. Tooltip is clamped to canvas bounds.
- Filter sidebar: vertical right column with active gold bar indicator (`right-[-16px] top-1/2 absolute span`)

**Dot data in `constants/properties.ts`:**
```ts
interface MapDot {
  id: string;
  name: string;
  location: string;
  rooms: number;
  category: MapCategory;
  top: number;   // percentage of 600px height
  left: number;  // percentage of 960px width
}
```
Original HTML used pixel values — all converted to % of the SVG viewBox.

---

## 8. Article Body Rendering

**File:** `components/news/ArticleBody.tsx`

Body content is structured data (NOT dangerouslySetInnerHTML). The `BodyBlock` union type:

```ts
type BodyBlock =
  | { type: 'lead'; text: string }      → .article-drop-cap class, 20px, white/85
  | { type: 'p'; text: string }         → 17px, leading-[1.85], hkb-text-body
  | { type: 'h3'; text: string }        → Playfair 26px, mt-16, white
  | { type: 'pullquote'; text: string; attribution: string }  → gold left border, italic
```

`renderBlock()` is a switch function that returns the correct JSX for each block type.

---

## 9. Dynamic News Route

**File:** `app/news/[slug]/page.tsx`

```ts
// params is a Promise in Next.js 16 App Router
interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = ALL_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();
  ...
}
```

**`ALL_ARTICLES`** = `[FEATURED_ARTICLE, ...NEWS_ARTICLES]` (7 articles total, all with `slug` + `body`).

---

## 10. Navbar Active State

`Navbar.tsx` is `'use client'`. Uses `usePathname()`:
```ts
const isActive = pathname === href || pathname.startsWith(`${href}/`);
```
Active styles: `text-hkb-gold border-b border-hkb-gold`.

**Current NAV_LINKS:**
```ts
{ label: 'Portfolio', href: '/portfolio' },
{ label: 'Ecosystem', href: '/ecosystem' },
{ label: 'About',     href: '/about' },
{ label: 'News',      href: '/news' },
{ label: 'Contact',   href: '/contact' },
```

---

## 11. Known Gotchas & Resolved Bugs

| Issue | Resolution |
|---|---|
| `lucide-react` missing `Linkedin`/`Twitter` | Use inline SVG paths — the installed version (1.7.0) doesn't export them |
| Tailwind config doesn't exist | All tokens in `app/globals.css` under `@theme inline {}` |
| Ken Burns doesn't restart on slide change | Use Framer Motion with changing `key` prop to force remount |
| `useState` with `as const` infers literal type | Explicitly type state: `useState<string>(...)` |
| `onSubmit` in Server Component | Move form to a `'use client'` component, or use `action="#"` on `<form>` |
| `next/image` remote hostnames | `images.unsplash.com` is configured in `next.config.ts` under `remotePatterns` |
| Google Fonts double-load | `next/font/google` in `layout.tsx` handles it — never add `@import` in CSS |
| SVG map dot positioning | Use `%` of viewBox dimensions, not raw pixels |

---

## 12. Rules of Engagement for the Next Claude

1. **Act as a Senior UX Lead.** Prioritize information architecture, visual hierarchy, and interaction quality over adding features. If something looks off, say so.

2. **Read before writing.** Never modify a file without reading it first. Never assume what exists — check the constants, check the component, then act.

3. **Logic over fluff.** No placeholder comments, no speculative abstractions, no unused props. Build exactly what the design requires.

4. **Sharp edges always.** `rounded-none` is the default. Never add border-radius unless the design explicitly shows it.

5. **Check Figma MCP first.** If the user shares a Figma URL or mentions a design, use the `mcp__claude_ai_Figma__get_design_context` tool to pull the exact copy, colors, and spacing before writing a single line of code.

6. **Respect the RSC boundary.** Server components are the default. Only add `'use client'` when you need: `useState`, `useEffect`, `usePathname`, `useRef`, event handlers, or Framer Motion. Pass server-rendered JSX as `children` to client wrappers.

7. **Pseudo-elements live in CSS, not JSX.** If you need `::before` or `::after`, add a named class to `app/globals.css` and apply it via `className`.

8. **No `tailwind.config.ts`.** All design tokens belong in `app/globals.css` under `@theme inline {}`.

9. **Inline SVGs for social icons.** `lucide-react` in this project does not export LinkedIn or Twitter. Use hand-written SVG paths.

10. **The next route to build is `/ecosystem`.** Check with the user for the HTML reference file before starting.
