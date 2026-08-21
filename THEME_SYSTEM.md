# Theme System Documentation

## Overview

The documentation site now includes a comprehensive, customizable theme system supporting multiple skin themes and dark mode.

## Features

✨ **6 Unique Skin Themes**
- Default (Sky Blue)
- Ocean (Cyan & Blue)
- Sunset (Orange & Pink)
- Forest (Green & Indigo)
- Midnight (Dark & Cyan)
- Lavender (Purple & Pink)

🌙 **Dark Mode Support**
- System preference detection
- Manual toggle
- Persistent user preferences

🎨 **Design Tokens**
- Comprehensive color palette
- Typography scales
- Spacing system
- Shadows and border radius

⚡ **Runtime Switching**
- No page reload required
- Smooth transitions
- LocalStorage persistence

## Installation & Setup

### 1. Import the Theme Provider

In `src/app/layout.tsx`:

```typescript
import { Provider } from '@/components/provider';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
```

### 2. Use Theme Components

```typescript
import { ThemeSwitcher, DarkModeToggle, SkinThemeSelector } from '@/components/provider';

export function Header() {
  return (
    <header>
      <ThemeSwitcher />
      {/* or */}
      <DarkModeToggle />
      {/* or */}
      <SkinThemeSelector />
    </header>
  );
}
```

## Theme System Architecture

### 1. **Theme Configuration** (`src/lib/theme.ts`)

Contains all theme definitions and utilities:

```typescript
// Available skin themes
export const skinThemes = {
  default: { ... },
  ocean: { ... },
  sunset: { ... },
  forest: { ... },
  midnight: { ... },
  lavender: { ... },
};

// Get theme by ID
export function getTheme(id: SkinThemeId) { ... }

// Apply theme to document
export function applyTheme(themeId: SkinThemeId) { ... }
```

### 2. **Theme Provider** (`src/components/theme-provider.tsx`)

React Context for managing theme state:

```typescript
export function ThemeProvider({ children }: { children: React.ReactNode })

export function useTheme() // Main hook
export function useSkinTheme() // Get current skin theme
export function useDarkMode() // Get/set dark mode
```

### 3. **Theme Switcher** (`src/components/theme-switcher.tsx`)

Pre-built UI components:

```typescript
<ThemeSwitcher /> // Full theme menu
<DarkModeToggle /> // Simple dark mode toggle
<SkinThemeSelector /> // Skin theme buttons
```

### 4. **Global Styles** (`src/app/global.css`)

CSS variables and utility classes for consistent styling across the site.

## Usage Examples

### Use the Hook

```typescript
'use client';

import { useTheme } from '@/components/provider';

export function MyComponent() {
  const { theme, setTheme, isDark, setIsDark } = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <p>Dark mode: {isDark ? 'on' : 'off'}</p>
      
      <button onClick={() => setTheme('ocean')}>
        Switch to Ocean Theme
      </button>
      
      <button onClick={() => setIsDark(!isDark)}>
        Toggle Dark Mode
      </button>
    </div>
  );
}
```

### Use CSS Variables

In your CSS/Tailwind:

```css
/* In components */
.card {
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  border-color: var(--color-border);
  box-shadow: var(--shadow-md);
}
```

### Use Tailwind Classes

```typescript
export function Button() {
  return (
    <button className="bg-primary-500 hover:bg-primary-600 text-white">
      Click me
    </button>
  );
}
```

## Color Palettes

### Light Mode (Default)

| Token | Color | Hex |
|-------|-------|-----|
| primary-500 | Sky Blue | #0ea5e9 |
| accent-500 | Purple | #8b5cf6 |
| success-500 | Green | #22c55e |
| warning-500 | Amber | #f59e0b |
| error-500 | Red | #ef4444 |
| neutral-900 | Dark | #18181b |

### Dark Mode

Same colors inverted with adjusted contrast ratios for readability.

## Design Tokens

### Spacing
```
xs: 0.25rem (4px)
sm: 0.5rem (8px)
md: 1rem (16px)
lg: 1.5rem (24px)
xl: 2rem (32px)
2xl: 3rem (48px)
```

### Border Radius
```
xs: 0.25rem
sm: 0.375rem
base: 0.5rem
md: 0.75rem
lg: 1rem
xl: 1.25rem
2xl: 1.5rem
```

### Shadows
```
xs: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
sm: 0 1px 3px 0 rgba(0, 0, 0, 0.1)
md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

## Customization

### Adding a New Skin Theme

Edit `src/lib/theme.ts`:

```typescript
export const skinThemes = {
  // ... existing themes
  
  myCustomTheme: {
    id: 'myCustomTheme',
    name: 'My Custom Theme',
    description: 'My custom theme description',
    primaryColor: '#your-color',
    accentColor: '#your-accent',
  },
};
```

### Modifying Colors

Update CSS variables in `src/app/global.css`:

```css
:root {
  --color-primary: #your-new-color;
  --color-accent: #your-new-accent;
}
```

### Adding Theme-Specific Styles

Use `data-theme` or `data-skin` attributes:

```css
[data-theme="dark"] .my-component {
  /* Dark mode styles */
}

[data-skin="ocean"] .my-component {
  /* Ocean theme styles */
}
```

## Best Practices

1. **Use CSS Variables** for colors instead of hardcoding hex values
2. **Use Tailwind Classes** for spacing, sizing, and responsive design
3. **Respect Dark Mode** - test components in both light and dark modes
4. **Test All Themes** - ensure components look good in all 6 skin themes
5. **Use Semantic Colors** - use primary for main actions, accent for secondary, etc.

## Browser Support

- Chrome/Edge 88+
- Firefox 87+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Theme switching is instant (no page reload)
- CSS variables are GPU-accelerated
- LocalStorage caching for persistence
- No JavaScript bundle bloat

## Troubleshooting

### Theme not persisting
- Check browser localStorage is enabled
- Verify `getStoredTheme()` is being called on mount

### Styles not updating
- Ensure components are wrapped with `Provider`
- Check CSS variables are using correct names
- Verify Tailwind config is up to date

### Dark mode not respecting system preference
- Check browser privacy settings
- Verify `prefers-color-scheme` media query support

## File Structure

```
src/
├── app/
│   ├── global.css (theme CSS variables and utilities)
│   └── layout.tsx (Provider integration)
├── components/
│   ├── provider.tsx (Main provider component)
│   ├── theme-provider.tsx (React context)
│   └── theme-switcher.tsx (UI components)
└── lib/
    └── theme.ts (Theme configuration and utilities)
```

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [CSS Variables MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [React Context API](https://react.dev/reference/react/useContext)
- [Color Palette Generator](https://www.tailwindcss.com/docs/customizing-colors)

## License

This theme system is part of the documentation project and follows the same license.
