# HKB Hotel Group — Design System Rules

> Comprehensive design system reference for the HKB Hotel Group website.
> Use this document when translating Figma designs into code, or when building new Figma components.

---

## 1. Design Tokens

### 1.1 Color Palette

#### Backgrounds
| Token | Hex | Usage |
|-------|-----|-------|
| `bg/primary` | `#050505` | Page background, hero sections, footer |
| `bg/card` | `#121212` | Card surfaces (news cards, elevated panels) |
| `bg/elevated` | `#0B0C10` | Section variation (contact hook, CTAs) |
| `bg/hover-row` | `#0A111F` | Interactive row hover state (dark navy) |
| `bg/glass` | `rgba(5,5,5,0.6)` | Glassmorphism panels (stats bar) with `backdrop-filter: blur(12px)` |

#### Brand Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `gold/primary` | `#C5A059` | Primary accent, CTAs, labels, eyebrows, dividers |
| `gold/hover` | `#D4B06A` | Gold hover/active state |
| `gold/glow` | `rgba(197,160,89,0.25)` | Box-shadow glow on gold buttons |
| `gold/subtle` | `rgba(197,160,89,0.06)` | Ambient radial background glow |
| `gold/error` | `#D4A054` | Subtle amber validation errors (form fields) |

#### Text Colors
| Token | Hex / RGBA | Usage |
|-------|------------|-------|
| `text/primary` | `#FFFFFF` | Headlines, active elements |
| `text/body` | `#94A3B8` | Body text, descriptions, subheadlines |
| `text/muted` | `rgba(255,255,255,0.60)` | Navigation links, secondary text |
| `text/dim` | `rgba(255,255,255,0.50)` | Form labels, property locations |
| `text/faded` | `rgba(255,255,255,0.40)` | Inactive tabs, stat labels, indexes |
| `text/ghost` | `rgba(255,255,255,0.35)` | Meta labels, footer links |
| `text/whisper` | `rgba(255,255,255,0.30)` | Card categories, inactive indicators |

#### Borders & Dividers
| Token | Value | Usage |
|-------|-------|-------|
| `border/subtle` | `1px solid rgba(255,255,255,0.08)` | Stats bar dividers, section separators |
| `border/divider` | `1px solid #1F2937` | Ecosystem row separators, form field underlines |
| `border/light` | `1px solid rgba(255,255,255,0.15)` | Portfolio section divider |
| `border/hover-gold` | `1px solid #C5A059` | Card hover borders |
| `border/input-focus` | `1px solid #C5A059` | Form input focus state |

---

### 1.2 Typography

#### Font Families
| Token | Font | Weight(s) | Loaded via |
|-------|------|-----------|------------|
| `font/display` | Playfair Display | 400, 700, 400i, 700i | Google Fonts |
| `font/body` | Inter | 400, 500, 700 | Google Fonts |

#### Font Import
```
https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Inter:wght@400;500;700&display=swap
```

#### Type Scale — Display (Playfair Display, Serif)

| Style Name | Size | Weight | Line Height | Letter Spacing | Usage |
|------------|------|--------|-------------|----------------|-------|
| `display/hero` | 64px | 700 | 1.12 | -0.02em | Hero headline |
| `display/section` | 48px | 700 | 1.15 | -0.01em | Section headlines, hook |
| `display/pillar` | 36px | 700 | 1.15 | -0.01em | Ecosystem pillar titles |
| `display/editorial` | 32px | 700i | 1.3 | 0 | Portfolio title (italic) |
| `display/quote` | 32px | 400i | 1.45 | -0.01em | Leadership quote (italic) |
| `display/stat` | 28px | 700 | 1.2 | 0 | Stat numbers |
| `display/card` | 24px | 700 | 1.3 | -0.01em | Card headlines, property names |
| `display/meta` | 22px | 700 | 1.2 | 0 | Meta stat values |
| `display/logo` | 22px | 700 | 1.2 | 0.04em | Logo text (uppercase) |
| `display/index` | 32px | 700 | 1.2 | 0 | Row indexes (40% opacity) |
| `display/watermark` | 200px+ | 700 | 1.0 | 0.08em | Footer watermark (outline, 5% opacity) |

#### Type Scale — Body (Inter, Sans-Serif)

| Style Name | Size | Weight | Line Height | Letter Spacing | Transform | Usage |
|------------|------|--------|-------------|----------------|-----------|-------|
| `body/large` | 20px | 400 | 1.65 | 0 | none | Hero subheadline |
| `body/regular` | 18px | 400 | 1.6 | 0 | none | Section subtitles |
| `body/default` | 16px | 400 | 1.65 | 0 | none | Descriptions, form inputs |
| `body/small` | 15px | 400 | 1.6 | 0 | none | Card summaries, button text |
| `body/caption` | 14px | 400–500 | 1.5 | 0.04em | uppercase | Navigation, property labels |
| `label/eyebrow` | 14px | 700 | 1.4 | 0.20em | uppercase | Section eyebrows (gold) |
| `label/tab` | 14px | 700 | 1.4 | 0.15em | uppercase | Category tabs |
| `label/date` | 13px | 700 | 1.4 | 0.08em | uppercase | Card dates (gold) |
| `label/stat` | 13px | 400 | 1.4 | 0.06em | uppercase | Stat labels |
| `label/sub` | 12px | 700 | 1.4 | 0.10em | uppercase | Sub-labels (gold) |
| `label/cta-small` | 12px | 700 | 1.4 | 0.08em | uppercase | Learn More links |
| `label/footer-title` | 12px | 700 | 1.4 | 0.12em | uppercase | Footer column titles (gold) |
| `label/category` | 11px | 700 | 1.4 | 0.12em | uppercase | Card category tags |
| `label/disclaimer` | 11px | 400 | 1.6 | 0.02em | none | Disclaimers, copyright |
| `label/copyright` | 11px | 400 | 1.4 | 0.04em | none | Footer copyright |
| `label/micro` | 10px | 400 | 1.4 | 0 | none | Smallest text (rarely used) |

#### Rendering
```css
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;
```

---

### 1.3 Spacing System

#### Page-Level
| Token | Value | Usage |
|-------|-------|-------|
| `page/width` | 1440px | All frames, max page width |
| `page/margin` | 120px | Left/right page padding |
| `content/width` | 1200px | Content container (ecosystem rows) |
| `form/max-width` | 600px | Form containers |

#### Section Spacing
| Token | Value | Usage |
|-------|-------|-------|
| `section/padding-y` | 120px top, 100px bottom | Standard section vertical padding |
| `section/header-gap` | 64px | Space between section header and content |
| `hero/height` | 800px | Hero + Portfolio fixed-height frames |

#### Component Spacing
| Token | Value | Usage |
|-------|-------|-------|
| `card/padding` | 40px 36px | News card internal padding |
| `card/gap` | 28px | Grid gap between cards |
| `row/height` | 180px | Ecosystem interactive row height |
| `row/padding-x` | 40px | Row internal horizontal padding |
| `row/gap` | 40px | Grid gap within rows |
| `form/field-gap` | 44px | Space between form fields |
| `nav/gap` | 36px | Navigation link gap |
| `stat/padding` | 28px 40px | Stat bar cell padding |
| `button/gap` | 16px | Gap between side-by-side buttons |

---

### 1.4 Shadows & Effects

| Token | Value | Usage |
|-------|-------|-------|
| `shadow/gold-hover` | `0 8px 30px rgba(197,160,89,0.25)` | Gold button hover |
| `shadow/gold-large` | `0 16px 48px rgba(197,160,89,0.3)` | Large gold CTA hover |
| `shadow/gold-card` | `0 16px 48px rgba(197,160,89,0.08)` | Card hover gold tint |
| `shadow/white-hover` | `0 8px 30px rgba(255,255,255,0.06)` | Ghost button hover |
| `shadow/white-large` | `0 12px 40px rgba(255,255,255,0.06)` | Large ghost CTA hover |
| `blur/glass` | `backdrop-filter: blur(12px)` | Stats bar glass effect |

---

## 2. Component Library

### 2.1 Buttons

All buttons use `border-radius: 0` (sharp architectural corners).

#### Primary Button (Gold Solid)
```
Default:    bg #C5A059 | text #000000 | border 1px #C5A059 | padding 16px 36px
Hover:      bg #D4B06A | border #D4B06A | translateY(-2px) | shadow gold-hover
Active:     translateY(0) | shadow reduced
Font:       Inter, 500, 15px, letter-spacing 0.02em
```

#### Primary Button — Large (Form Submit)
```
Default:    bg #C5A059 | text #000000 | border 1px #C5A059 | padding 20px 48px | full-width
Hover:      bg #D4B06A | translateY(-2px) | shadow gold-large
Active:     translateY(0) | shadow 0 4px 16px rgba(197,160,89,0.15)
Loading:    text transparent | spinner (20px, 2px border, black, rotate)
Font:       Inter, 700, 14px, uppercase, letter-spacing 0.10em
```

#### Secondary Button (Ghost / Outline White)
```
Default:    bg transparent | text #FFFFFF | border 1px #FFFFFF | padding 16px 36px
Hover:      bg rgba(255,255,255,0.08) | translateY(-2px) | shadow white-hover
Font:       Inter, 500, 15px, letter-spacing 0.02em
```

#### Ghost CTA (Portfolio Center)
```
Default:    bg transparent | text #FFFFFF | border 1px #FFFFFF | padding 18px 44px | gap 12px
Hover:      bg rgba(255,255,255,0.08) | translateY(-2px) | shadow white-large
Arrow:      → character, translateX(4px) on hover
Font:       Inter, 500, 15px, letter-spacing 0.04em
```

#### Text Link + Arrow
```
Default:    text rgba(255,255,255,0.6) | gap 8px
Hover:      text #C5A059 | arrow translateX(4px)
Font:       Inter, 500, 14px, letter-spacing 0.04em
```

#### Text Link + Underline (Leadership CTA)
```
Default:    text #FFFFFF | border-bottom 1px rgba(255,255,255,0.3)
Hover:      text #C5A059 | border-bottom #C5A059
Font:       Inter, 600, 14px
```

#### Learn More + Icon
```
Default:    text #FFFFFF | 24×24 icon box (1px border rgba(255,255,255,0.25))
Hover:      text #C5A059 | icon border #C5A059 | translateX(4px)
Font:       Inter, 700, 12px, uppercase, letter-spacing 0.08em
Icon:       "+" character inside box
```

---

### 2.2 Form Fields

All form fields use bottom-border-only styling. No background fill. No side borders.

#### Text Input
```
Default:    bg transparent | border-bottom 1px #1F2937 | padding 24px 0 12px
Focus:      border-bottom 1px #C5A059
Error:      border-bottom 1px #D4A054
Font:       Inter, 400, 16px, color #FFFFFF
```

#### Textarea
```
Same as Text Input, plus:
Height:     120px | resize none | line-height 1.6
```

#### Floating Label
```
Resting:    position absolute | top 24px | Inter 400 16px | rgba(255,255,255,0.50)
Focused:    top 0 | font-size 12px | color #C5A059
Has Value:  top 0 | font-size 12px | color rgba(255,255,255,0.50)
Error:      (inherits focused/has-value position)
Transition: all 0.35s cubic-bezier(0.25,0.46,0.45,0.94)
```

#### Error Message
```
Font:       Inter, 400, 12px, #D4A054
Spacing:    margin-top 8px
Animation:  fade in + translateY(-4px → 0) over 0.3s
```

---

### 2.3 Cards

#### News Card
```
Default:    bg #121212 | padding 40px 36px | border 1px transparent
Hover:      border 1px #C5A059 | translateY(-4px) | shadow gold-card
            + 2px gold accent line at top (scaleX 0 → 1 from left)
Content:
  Category: Inter 700 11px uppercase 0.12em | rgba(255,255,255,0.30)
  Date:     Inter 700 13px uppercase 0.08em | #C5A059
  Headline: Playfair Display 700 24px | #FFFFFF
  Summary:  Inter 400 15px 1.6 | #94A3B8 | 2-line clamp
  Link:     Inter 600 12px uppercase 0.08em | rgba(255,255,255,0.4) → #C5A059 on hover
```

---

### 2.4 Tabs

#### Category Tab (Portfolio)
```
Default:    Inter 700 14px uppercase 0.15em | rgba(255,255,255,0.40) | padding 20px 32px
Active:     color #FFFFFF | 2px white underline (scaleX 0 → 1)
Hover:      color rgba(255,255,255,0.70)
Transition: color 0.4s, underline transform 0.4s
```

---

### 2.5 Navigation

#### Top Navigation Bar
```
Layout:     flex, space-between, padding 32px 120px
Logo:       Playfair Display 700 22px, uppercase, 0.04em tracking, dot in gold
Links:      Inter 400 14px, rgba(255,255,255,0.6), uppercase, 0.04em, gap 36px
Hover:      color #C5A059
Active:     color #C5A059 (on Contact page, active link is gold)
```

#### Slider Indicators (Dash Style)
```
Inactive:   28px × 3px | rgba(255,255,255,0.30) | sharp corners
Active:     40px × 3px | #FFFFFF
Hover:      rgba(255,255,255,0.55)
Gap:        10px
Transition: all 0.4s
```

---

### 2.6 Interactive Rows (Ecosystem)

```
Layout:     grid: 60px | 1fr | 1fr | 120px | gap 40px | height 180px | padding-x 40px
Border:     1px #1F2937 top (last child: also bottom)
Default:    bg transparent
Hover:      bg #0A111F | 3px gold accent bar left edge (scaleY 0 → 1)
            Index color → rgba(197,160,89,0.6)
            Description color → #B0BEC5
            CTA → gold + translateX(4px)
```

---

### 2.7 Stats Bar

```
Layout:     flex, 4 equal columns, bottom-anchored
Background: rgba(5,5,5,0.6) + backdrop-filter blur(12px)
Border:     1px rgba(255,255,255,0.08) top + between cells
Cell:       padding 28px 40px
Number:     Playfair Display 700 28px #C5A059
Label:      Inter 400 13px rgba(255,255,255,0.4) uppercase 0.06em
```

---

### 2.8 Footer

#### Watermark Text
```
Font:       Playfair Display 700 200px+ uppercase
Stroke:     -webkit-text-stroke: 1px rgba(255,255,255,0.05)
Color:      transparent (outline only)
Position:   absolute, bottom -30px, centered
```

#### Footer Columns
```
Title:      Inter 700 12px #C5A059 uppercase 0.12em
Links:      Inter 400 13px rgba(255,255,255,0.50) → #C5A059 on hover
Gap:        14px between links, 72px between columns
```

#### Social Icons
```
Size:       36×36px | border 1px rgba(255,255,255,0.12)
Color:      rgba(255,255,255,0.5)
Hover:      border #C5A059 | color #C5A059
```

#### Copyright
```
Font:       Inter 400 11px #94A3B8, centered
Divider:    1px rgba(255,255,255,0.06) above
```

---

## 3. Overlays & Image Treatment

### Hero / Portfolio Background Images
```
Image:        object-fit cover, full-bleed
Darken Layer: mix-blend-mode: multiply | bg #050505 | opacity 0.45
Gradient:     linear-gradient(to top,
                rgba(5,5,5,1.0) 0%,
                rgba(5,5,5,0.85) 25%,
                rgba(5,5,5,0.55) 50%,
                rgba(5,5,5,0.35) 75%,
                rgba(5,5,5,0.20) 100%)
Vignette:     radial-gradient(ellipse at center, transparent 40%, rgba(5,5,5,0.5) 100%)
Ken Burns:    scale(1) → scale(1.06) over 8s
```

### Portfolio Background
```
Overlay:      rgba(5,5,5,0.60) solid dark overlay
Vignette:     Same as above
Transition:   opacity 1.2s cross-fade between tabs
```

### Leadership Photo
```
Filter:       grayscale(100%) contrast(1.1)
Hover:        grayscale(80%) contrast(1.05)
Edge Blend:   120px gradient from right edge → transparent (to blend into text column)
```

---

## 4. Motion & Animation

### Global Easing Curve
```
Standard:    cubic-bezier(0.25, 0.46, 0.45, 0.94)   — used everywhere
```

### Entrance Animations

| Animation | Properties | Duration | Delay Pattern |
|-----------|-----------|----------|---------------|
| `fadeUp` | opacity 0→1, translateY(30px→0) | 1.0s | Staggered by 0.2–0.3s |
| `lineReveal` | opacity 0→1, scaleX(0→1) | 0.8s | After fadeUp |
| `imageReveal` | opacity 0→1, scale(1.05→1) | 2.0s | First element |
| `kenBurns` | scale(1→1.06) | 8.0s | On active slide |

### Scroll Reveal (IntersectionObserver)
```
Threshold:   0.12–0.15
Root Margin: 0px 0px -40px 0px
Effect:      opacity 0→1, translateY(28px→0)
Duration:    0.7s
Stagger:     0.05s–0.33s per child (ecosystem rows)
```

### Hover Transitions
```
Buttons:     0.35s–0.4s | translateY(-2px) + shadow
Cards:       0.45s | translateY(-4px) + border + shadow
Rows:        0.45s bg | 0.4s accent bar scaleY | 0.4s text color
Links:       0.3s color
Tabs:        0.4s underline scaleX + color
Arrows:      0.3s–0.35s translateX(4px)
```

### Slide Transitions
```
Hero slider:      opacity 1.4s cross-fade
Portfolio tabs:   opacity 1.2s cross-fade
Property info:    0.4s opacity + translateY(8px) fade-swap
```

---

## 5. Layout Patterns

### Frame Sizes
| Frame | Width | Height |
|-------|-------|--------|
| Hero | 1440px | 800px (fixed) |
| Ecosystem | 1440px | auto (content) |
| Portfolio | 1440px | 800px (fixed) |
| News | 1440px | auto (content) |
| Leadership | 1440px | 700px min-height |
| Contact Hook | 1440px | auto (padding-driven) |
| Footer | 1440px | auto |
| Contact Page | 1440px | 100vh min-height |

### Grid Systems
| Context | Columns | Gap |
|---------|---------|-----|
| News Cards | 3-col equal | 28px |
| Ecosystem Rows | 60px / 1fr / 1fr / 120px | 40px |
| Leadership | 1fr / 1fr (50/50 split) | 0 |
| Footer Columns | 5 columns, flex | 72px |
| Stats Bar | 4 equal flex | 0 (border dividers) |

### Content Alignment
```
Hero:         left-aligned, vertically centered, 120px left margin
Ecosystem:    left-aligned, 1200px centered container
Portfolio:    left-aligned header, center CTA, spread bottom info
News:         left-aligned header, 3-col grid
Leadership:   50/50 split, right column vertically centered, 80px padding
Hook:         center-aligned (text + CTA)
Contact:      center-aligned (header + form)
Footer:       flex space-between (brand left, columns right)
```

---

## 6. Decorative Elements

| Element | Specs | Usage |
|---------|-------|-------|
| Gold Accent Line | 48px × 2px, #C5A059 | Above hero headline |
| Property Underline | 40px × 1px, #C5A059 | Below property labels |
| Section Divider | 100% × 1px, rgba(255,255,255,0.15) | Portfolio header separator |
| Row Hover Bar | 3px × full height, #C5A059, left edge | Ecosystem row hover |
| Card Top Line | 100% × 2px, #C5A059 | News card hover accent |
| Quote Mark | Playfair Display 80px, rgba(197,160,89,0.20) | Leadership quote |
| Ambient Glow | radial-gradient, rgba(197,160,89,0.03–0.06) | Contact page, hook section |
| HKB Watermark | 280px outline text, 5% opacity | Contact page bottom-left |
| Footer Watermark | 200px+ outline text, 5% opacity | Footer bottom center |

---

## 7. Figma Implementation Notes

### Naming Convention (BEM-inspired)
```
Section / Element / Modifier
hero/headline
hero/subheadline
hero/actions/btn--primary
ecosystem/row/default
ecosystem/row/hover
momentum/card/default
momentum/card/hover
form/input/default
form/input/focus
form/input/error
form/input/filled
```

### Component Variants to Build in Figma

**Buttons** (5 variants each with Default, Hover, Active, Disabled):
- Primary Gold Solid
- Primary Gold Large (Full Width)
- Secondary Ghost White
- Ghost CTA with Arrow
- Text Link + Arrow
- Text Link + Underline
- Learn More + Icon Box

**Form Fields** (4 states each):
- Text Input: Default, Focus, Filled, Error
- Textarea: Default, Focus, Filled, Error
- Floating Label: Resting, Focused, Has Value, Error

**Cards**:
- News Card: Default, Hover

**Tabs**:
- Category Tab: Default, Hover, Active

**Rows**:
- Ecosystem Row: Default, Hover

**Navigation**:
- Nav Link: Default, Hover, Active
- Slider Dash: Inactive, Active, Hover

**Stats**:
- Stat Cell: Standard

### Auto Layout Settings
```
Page-level horizontal padding: 120px
Section vertical padding: 120px / 100px
Content max-width constraint: 1200px (ecosystem), 600px (forms)
Card grid: auto-layout, 28px gap, fill-container
Button internal: 16px vertical, 36px horizontal (standard)
Form field gap: 44px
```

### Color Styles to Register
```
BG/Primary          #050505
BG/Card             #121212
BG/Elevated         #0B0C10
BG/Hover-Navy       #0A111F
Gold/Primary        #C5A059
Gold/Hover          #D4B06A
Gold/Error          #D4A054
Text/Primary        #FFFFFF
Text/Body           #94A3B8
Text/Muted-60       rgba(255,255,255,0.60)
Text/Dim-50         rgba(255,255,255,0.50)
Text/Faded-40       rgba(255,255,255,0.40)
Text/Ghost-35       rgba(255,255,255,0.35)
Text/Whisper-30     rgba(255,255,255,0.30)
Border/Subtle       rgba(255,255,255,0.08)
Border/Divider      #1F2937
Border/Light        rgba(255,255,255,0.15)
```

### Text Styles to Register
Register all entries from the Type Scale tables in Section 1.2 as shared Figma text styles using the naming format: `Display/Hero`, `Display/Section`, `Body/Large`, `Label/Eyebrow`, etc.

---

## 8. Accessibility Notes

- All interactive elements use `cursor: pointer`
- Slider indicators use `aria-label="Slide N"`
- Form fields use semantic `<label>` elements linked via `for` attribute
- Form uses `novalidate` with custom JS validation
- Color contrast: Gold `#C5A059` on `#050505` = 7.2:1 ratio (AAA)
- White `#FFFFFF` on `#050505` = 19.5:1 ratio (AAA)
- Body text `#94A3B8` on `#050505` = 5.8:1 ratio (AA)
- Focus states are visually distinct (gold border + label color change)

---

*Last updated: February 2026 — HKB Hotel Group Design System v1.0*
