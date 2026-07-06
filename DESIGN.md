---
name: Aeris Performance
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#434655'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#ab0b1c'
  on-tertiary: '#ffffff'
  tertiary-container: '#cf2c30'
  on-tertiary-container: '#ffecea'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3ad'
  on-tertiary-fixed: '#410004'
  on-tertiary-fixed-variant: '#930013'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-data:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1440px
  gutter: 1.5rem
  margin-edge: 2rem
  stack-sm: 0.5rem
  stack-md: 1rem
  stack-lg: 2rem
---

## Brand & Style

The design system is engineered for high-performance fitness coaching, prioritizing clarity, data density, and professional trust. It targets elite coaches and athletes who require immediate insights without cognitive overload.

The aesthetic follows a **Refined Professional Minimalism** movement. It utilizes ample whitespace to separate complex data sets, a restrained color palette to focus attention on performance metrics, and a structural rigor inspired by modern SaaS dashboards. The emotional response is one of calm control, precision, and athletic excellence.

## Colors

The palette is built on a foundation of "Cool Slate" neutrals to maintain a professional, tech-forward environment.

- **Primary (Blue 600):** Used for primary actions, active navigation states, and key data progress indicators. It signals momentum and reliability.
- **Secondary (Slate 500):** Reserved for metadata, iconography, and secondary supporting text to maintain a clear visual hierarchy.
- **Alert (Red 500):** Applied sparingly for critical performance alerts, missed targets, or heart rate zones exceeding thresholds.
- **Backgrounds:** A tiered system of White (#FFFFFF) for cards and Slate 50 (#F8FAFC) for page backgrounds to create subtle structural contrast.

## Typography

The typography system relies on **Inter** for its exceptional legibility in data-heavy environments. 

- **Headlines:** Use tighter letter-spacing and semi-bold weights to create a strong anchor for dashboard sections.
- **Data Display:** For numerical values in tables and charts, consider a tabular-num-capable font or high-legibility sans-serif to ensure columns align perfectly.
- **Labels:** Small, uppercase labels provide category context without competing with the primary data values.
- **Mobile Scaling:** Large display titles should scale down to 28px on mobile devices to maintain vertical rhythm.

## Layout & Spacing

This design system utilizes a **12-column fluid grid** for the main content area, paired with a fixed 280px sidebar for navigation.

- **Vertical Rhythm:** A strict 4px/8px base unit system ensures consistency across all component heights and margins.
- **Data Density:** Content-heavy views (like athlete rosters) use "Comfortable" spacing with 16px vertical padding in table rows, while "Compact" views for analytics use 8px.
- **Breakpoints:** 
  - **Desktop (1280px+):** Full sidebar and multi-column widget layout.
  - **Tablet (768px - 1279px):** Collapsed sidebar (icons only), 2-column widget stack.
  - **Mobile (<767px):** Single column, bottom navigation bar, reduced horizontal margins (1rem).

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Subtle Ambient Shadows**. 

- **Level 0 (Background):** Slate 50. The canvas for all content.
- **Level 1 (Cards/Surface):** Pure White. Used for the primary container of data widgets. Features a 1px border in Slate 200 and a very soft, diffused shadow (0px 4px 6px -1px rgba(0,0,0,0.05)).
- **Level 2 (Overlays):** Modals and dropdowns. Use a more pronounced shadow (0px 10px 15px -3px rgba(0,0,0,0.1)) to indicate physical separation from the dashboard.
- **Interactive States:** Buttons and interactive cards should "lift" slightly on hover using a transition of the shadow depth rather than a change in border color.

## Shapes

The shape language is **Rounded**, balancing the technical nature of fitness data with a friendly, modern approachable feel.

- **Containers:** Dashboard cards and main content areas use a 0.5rem (8px) radius.
- **Action Elements:** Primary buttons and input fields utilize the same 8px radius for a cohesive interactive language.
- **Status Pills:** Tags and chips for workout categories or status (e.g., "Completed") use a full pill-shape (9999px) to distinguish them from clickable buttons.

## Components

### Buttons
- **Primary:** Solid Blue 600, White text. No gradient. 8px radius.
- **Secondary:** Ghost style. Slate 200 border, Slate 700 text.
- **Icon Buttons:** Square 1:1 aspect ratio, subtle gray hover state.

### Data Tables
- **Header:** Slate 50 background, uppercase Label-MD typography.
- **Rows:** 1px bottom border in Slate 100. Hover state changes background to a very faint blue (Blue 50).
- **Cells:** Vertical alignment centered. Numerical data is right-aligned for easy comparison.

### Cards & Widgets
- **Header:** Includes a title and an optional "More" (ellipsis) action.
- **Body:** Standardized 24px padding.
- **Charts:** Use a custom color scale: Blue 500 (Primary), Cyan 400 (Secondary), and Red 400 (Alert/Threshold).

### Input Fields
- **Default State:** 1px border (Slate 300), 8px radius.
- **Focus State:** 2px Blue 500 ring with a 2px offset.
- **Validation:** Soft Red 50 background with Red 600 text for error states.

### Progress Indicators
- **Linear Rails:** Slate 100 background, Primary Blue 600 fill. 4px height for subtle integration within tables.