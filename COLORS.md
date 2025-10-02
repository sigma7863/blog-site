# Available Colors

## TailwindCSS v4 Color Palette

In TailwindCSS v4, all colors must be explicitly defined in the `@theme` directive in `src/styles/global.css`.

### Custom Colors

These are the custom blue-tinted dark theme colors:

```css
--color-dark-bg: #0a0e1a        /* Main background */
--color-dark-surface: #111827   /* Card/surface background */
--color-dark-border: #1e293b    /* Border color */
--color-blue-accent: #3b82f6    /* Primary accent */
--color-blue-light: #60a5fa     /* Light blue */
--color-blue-dark: #1e40af      /* Dark blue */
```

**Usage in components:**
- `bg-dark-bg` - Main background
- `bg-dark-surface` - Cards, surfaces
- `border-dark-border` - Borders
- `text-blue-accent` - Links, accents
- `text-blue-light` - Headings, highlights
- `bg-blue-dark` - Dark blue backgrounds

### Gray Palette

Standard gray colors for text and UI elements:

```css
--color-gray-50: #f9fafb
--color-gray-100: #f3f4f6
--color-gray-200: #e5e7eb
--color-gray-300: #d1d5db
--color-gray-400: #9ca3af
--color-gray-500: #6b7280
--color-gray-600: #4b5563
--color-gray-700: #374151
--color-gray-800: #1f2937
--color-gray-900: #111827
--color-gray-950: #030712
```

**Usage in components:**
- `text-gray-100` - Very light text (body text on dark bg)
- `text-gray-300` - Light text (navigation)
- `text-gray-400` - Muted text (dates, descriptions)
- `text-gray-500` - Secondary text
- `bg-gray-800` - Dark backgrounds
- `bg-gray-900` - Darker backgrounds

## Adding New Colors

To add new colors, edit `src/styles/global.css` and add them to the `@theme` block:

```css
@theme {
  /* Your new color */
  --color-custom-name: #hexcode;
}
```

Then use it in your components:

```html
<div class="bg-custom-name text-custom-name">
  Content
</div>
```

## Opacity Modifiers

You can use opacity modifiers with any color:

```html
<div class="bg-blue-accent/50">50% opacity</div>
<div class="text-gray-400/30">30% opacity</div>
```

## Gradients

Use the defined colors in gradients:

```html
<div class="bg-gradient-to-br from-blue-dark to-dark-border">
  Gradient background
</div>
```
