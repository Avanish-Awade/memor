---
name: Serene Academic Support
colors:
  surface: '#f6faff'
  surface-dim: '#b5dfff'
  surface-bright: '#f6faff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eaf5ff'
  surface-container: '#dff0ff'
  surface-container-high: '#d3ebff'
  surface-container-highest: '#c7e7ff'
  on-surface: '#001e2e'
  on-surface-variant: '#41474d'
  inverse-surface: '#00344c'
  inverse-on-surface: '#e5f2ff'
  outline: '#72787d'
  outline-variant: '#c1c7cd'
  surface-tint: '#38637e'
  primary: '#1d4b65'
  on-primary: '#ffffff'
  primary-container: '#38637e'
  on-primary-container: '#b3defe'
  inverse-primary: '#a1cceb'
  secondary: '#356668'
  on-secondary: '#ffffff'
  secondary-container: '#b9ecee'
  on-secondary-container: '#3c6c6e'
  tertiary: '#414941'
  on-tertiary: '#ffffff'
  tertiary-container: '#586158'
  on-tertiary-container: '#d3dcd0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c7e7ff'
  primary-fixed-dim: '#a1cceb'
  on-primary-fixed: '#001e2e'
  on-primary-fixed-variant: '#1d4b65'
  secondary-fixed: '#b9ecee'
  secondary-fixed-dim: '#9ecfd1'
  on-secondary-fixed: '#002021'
  on-secondary-fixed-variant: '#1a4e50'
  tertiary-fixed: '#dce5d9'
  tertiary-fixed-dim: '#c0c9be'
  on-tertiary-fixed: '#161d16'
  on-tertiary-fixed-variant: '#404940'
  background: '#f6faff'
  on-background: '#001e2e'
  surface-variant: '#c7e7ff'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  section-gap: 64px
---

## Brand & Style
The design system is built on a foundation of "Restorative Clarity." It targets a collegiate audience experiencing varying degrees of academic and personal stress, providing a digital sanctuary that feels supportive rather than institutional. The brand personality is empathetic and grounded, utilizing a **Corporate/Modern** style infused with **Minimalist** breathing room and **Glassmorphic** softness. 

The goal is to eliminate cognitive load through high-contrast legibility and a non-linear, organic flow. Emotional responses should pivot from "overwhelmed" to "contained." The visual language avoids sharp edges or aggressive transitions, opting instead for a fluid, human-centric interface that prioritizes accessibility and mental ease.

## Colors
This design system employs a palette of "Biophilic Tones"—natural slate blues and cooling cyans designed to lower heart rates and reduce visual anxiety. 

- **Primary (Slate Calm):** A deep, stabilizing blue-grey used for primary actions and grounding elements.
- **Secondary (Sky Mist):** A soft cyan used for supportive accents and soft highlights.
- **Tertiary (Parchment):** The primary background color to reduce the harshness of pure white (#FFFFFF).
- **Neutral (Steel Blue):** Reserved for secondary text and structural borders.

**Severity Indicators:**
- **Level 1 (Daily/Light):** A soft mint green, signaling stability and routine maintenance.
- **Level 2 (Moderate/Deep):** A warm, non-alarming amber for reflective deep dives.
- **Level 3 (Clinical/Action):** A muted, sophisticated red to signal urgency without inducing panic.

## Typography
We utilize **Inter** across all levels for its exceptional legibility and systematic weight distribution. The type hierarchy is intentionally "breathable," with generous line heights to prevent text-heavy pages from feeling claustrophobic.

Headlines use a tighter letter-spacing and heavier weights to feel authoritative yet approachable. Body copy remains at a comfortable 16px base to ensure readability for users who may be experiencing fatigue or visual stress. All "Level" indicators should use the `label-sm` style in uppercase for clear categorization.

## Layout & Spacing
The design system follows a **Fluid Grid** model with a specific focus on "Negative Space as Content." By providing large margins and gaps between sections, we reduce the user's "visual noise" threshold.

- **Desktop:** 12-column grid, 1200px max-width, 24px gutters.
- **Tablet:** 8-column grid, fluid width, 20px gutters.
- **Mobile:** 4-column grid, 16px margins to maximize screen real estate while maintaining touch targets.

Spacing is based on an 8px base unit. Component-level padding should always be generous; for example, cards should rarely have less than 24px (3 units) of internal padding to maintain a feeling of lightness.

## Elevation & Depth
Hierarchy is established through **Tonal Layers** and **Ambient Shadows**. This design system avoids harsh blacks in its shadow casting, opting for shadows tinted with the primary or neutral colors to maintain a soft, cohesive look.

- **Level 0 (Surface):** The Tertiary (Parchment) background.
- **Level 1 (Cards/Inputs):** White surface with a `0px 4px 20px rgba(56, 99, 126, 0.05)` shadow.
- **Level 2 (Modals/Popovers):** White surface with a `0px 12px 32px rgba(0, 0, 0, 0.08)` shadow and a subtle backdrop blur (8px) on the layer below.

Use low-contrast outlines (1px solid #E9ECEF) for interactive elements like input fields to provide structure without adding visual "weight."

## Shapes
The shape language is inherently **Rounded** to evoke safety and friendliness. Sharp corners are strictly prohibited in the UI as they can be perceived as "aggressive" or "clinical" in a mental health context.

- **Standard Buttons/Cards:** 0.5rem (8px) radius.
- **Search Bars/Level Badges:** 1rem (16px) radius to create a softer, pill-like appearance.
- **Illustrations:** Should feature organic, rounded forms with no hard vertices.

## Components
- **Buttons:** Primary buttons use a solid Slate Calm fill with white text. Secondary buttons use a Sky Mist tint with Steel Blue text. Transitions should be slow and ease-in-out (200ms).
- **Cards:** Use as the primary container for all data. Cards should feature a subtle 1px border and the Level 1 ambient shadow.
- **Data Visualization:** Charts should use rounded caps on bars and smooth splines for line graphs. Avoid thin, spindly lines; use a 3px stroke minimum. Use the status tokens (Level 1-3) to color-code data points.
- **Chips/Badges:** Small, pill-shaped elements used for mood tags or level indicators. They should have a low-opacity background tint of the status color with high-contrast text.
- **Input Fields:** Large tap targets (48px height minimum) with soft 8px corners. The focus state should use a 2px Sky Mist glow rather than a harsh border change.
- **Mood Sliders:** Custom sliders with a large, circular thumb to encourage tactile engagement. The track should thicken as the value increases, utilizing a gradient from Level 1 to Level 3.