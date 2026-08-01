---
name: Botanical Heritage
colors:
  surface: '#faf9f6'
  surface-dim: '#dadad6'
  surface-bright: '#faf9f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f0'
  surface-container: '#eeeeea'
  surface-container-high: '#e8e8e4'
  surface-container-highest: '#e3e3df'
  on-surface: '#1a1c1a'
  on-surface-variant: '#424842'
  inverse-surface: '#2f312f'
  inverse-on-surface: '#f1f1ed'
  outline: '#727972'
  outline-variant: '#c2c8c0'
  surface-tint: '#46664e'
  primary: '#072714'
  on-primary: '#ffffff'
  primary-container: '#1e3d28'
  on-primary-container: '#86a88d'
  inverse-primary: '#accfb2'
  secondary: '#5d5f5b'
  on-secondary: '#ffffff'
  secondary-container: '#e2e3de'
  on-secondary-container: '#636561'
  tertiary: '#1a2500'
  on-tertiary: '#ffffff'
  tertiary-container: '#2c3c00'
  on-tertiary-container: '#8bab3d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c7eccd'
  primary-fixed-dim: '#accfb2'
  on-primary-fixed: '#01210e'
  on-primary-fixed-variant: '#2e4d37'
  secondary-fixed: '#e2e3de'
  secondary-fixed-dim: '#c6c7c2'
  on-secondary-fixed: '#1a1c19'
  on-secondary-fixed-variant: '#454744'
  tertiary-fixed: '#ccf078'
  tertiary-fixed-dim: '#b0d360'
  on-tertiary-fixed: '#151f00'
  on-tertiary-fixed-variant: '#394d00'
  background: '#faf9f6'
  on-background: '#1a1c1a'
  surface-variant: '#e3e3df'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Poppins
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Poppins
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Poppins
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style

This design system embodies a premium, organic, and sophisticated aesthetic tailored for an audience that values nature, storytelling, and thoughtful gifting. The visual narrative is built on the concept of "The Epistle"—a personal, handwritten letter from nature—translating into a UI that feels timeless and editorial.

The design style is **Minimalist with Tactile accents**. It prioritizes heavy whitespace and structured layouts to evoke the calm of a gallery, while using subtle textures and high-quality botanical imagery to ground the digital experience in the physical world. The goal is to evoke an emotional response of tranquility, luxury, and environmental connection.

## Colors

The palette is rooted in a "Forest and Parchment" theme. 

- **Deep Forest Green (#1E3D28):** Used for primary brand moments, high-contrast backgrounds (like footers and hero sections), and primary call-to-action buttons.
- **Soft Cream (#F7F7F2):** Acts as the primary canvas color, providing a softer, more organic feel than pure white.
- **Earthy Accents:** **Moss Green (#A7C957)** is used for success states and secondary highlights, while **Natural Linen (#EADBC8)** provides a bridge for decorative elements and subtle dividers.
- **Charcoal (#333333):** Reserved for body text to ensure maximum legibility against the cream background without the harshness of pure black.

## Typography

The typography system relies on a high-contrast pairing of an elegant serif and a clean, modern sans-serif.

- **Headlines:** Playfair Display is utilized for all major headings. Its high stroke contrast and traditional serifs communicate authority and premium quality.
- **Body & Interface:** Poppins provides a neutral, highly readable counterpoint. Its geometric clarity ensures that functional UI elements remain legible across all devices.
- **Labels:** Small caps and increased letter spacing are applied to labels and category tags to create an organized, curated feel.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop, centered to create a focused, editorial experience reminiscent of a high-end magazine.

- **Grid:** A 12-column grid is used for desktop (1280px max-width) with generous 24px gutters.
- **Rhythm:** An 8px linear scale governs all internal spacing. For vertical rhythm, sections are separated by large "breathable" margins (80px–120px) to maintain the minimalist intent.
- **Mobile:** Reflows to a single column with 16px side margins. Elements like product cards should utilize a 2-column masonry or fixed-height grid where appropriate.

## Elevation & Depth

This system avoids heavy shadows in favor of **Tonal Layers** and **Low-Contrast Outlines**.

- **Surfaces:** Depth is created by placing primary green or cream containers on top of one another. For example, a card may use a slightly darker cream or a very thin 1px border in `#EADBC8`.
- **Shadows:** When necessary for functional floating elements (like dropdowns), use "Ambient Shadows"—highly diffused (24px+ blur), low opacity (5-10%), and tinted with the primary green to maintain a soft, organic feel.
- **Glassmorphism:** Use subtle backdrop blurs (8px-12px) on navigation bars to allow the botanical photography to peek through while scrolling.

## Shapes

The shape language is "Soft" and understated. 

- **Corners:** A standard radius of `0.25rem` (4px) is applied to buttons and input fields to remove the "sharpness" of digital interfaces while maintaining a professional, structured look. 
- **Large Components:** Cards and imagery may use `rounded-lg` (8px) to feel more approachable.
- **Circular Elements:** Icons and profile images should use full pill-rounding to contrast against the otherwise rectangular grid.

## Components

- **Buttons:** Primary buttons feature a solid Forest Green background with Cream text. Secondary buttons are outlined in Green or Natural Linen. Maintain a generous horizontal padding (24px-32px).
- **Cards:** Product and story cards should be borderless or use a very faint `#EADBC8` stroke. They must emphasize imagery, with text strictly following the hierarchy (Headline-sm for titles, Body-md for descriptions).
- **Input Fields:** Use a Soft Cream background with a bottom-only border or a very thin surrounding stroke. Focus states should transition the border color to Forest Green.
- **Chips/Tags:** Used for plant categories (e.g., "Low Maintenance"). These should have a subtle earthy background (`#EADBC8` at 30% opacity) and use the `label-sm` typography style.
- **Icons:** Use thin-stroke, monolinear icons. Avoid solid/filled icons unless they represent an active state.