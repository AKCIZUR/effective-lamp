/**
 * Theme Configuration System
 * Centralized theme management for consistent design across the documentation
 */

export type ThemeMode = 'light' | 'dark' | 'auto';

export interface ThemeColors {
  primary: Record<string, string>;
  accent: Record<string, string>;
  success: Record<string, string>;
  warning: Record<string, string>;
  error: Record<string, string>;
  neutral: Record<string, string>;
}

export interface ThemeConfig {
  name: string;
  mode: ThemeMode;
  colors: ThemeColors;
  typography: {
    fontFamily: string;
    headingScale: number;
    lineHeight: number;
  };
  spacing: {
    scale: number;
  };
  borderRadius: {
    default: string;
  };
  shadows: {
    default: string;
  };
}

/**
 * Default Light Theme Configuration
 */
export const lightTheme: ThemeConfig = {
  name: 'light',
  mode: 'light',
  colors: {
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c3d66',
    },
    accent: {
      50: '#f5f3ff',
      100: '#ede9fe',
      200: '#ddd6fe',
      300: '#c4b5fd',
      400: '#a78bfa',
      500: '#8b5cf6',
      600: '#7c3aed',
      700: '#6d28d9',
      800: '#5b21b6',
      900: '#4c1d95',
    },
    success: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#145231',
    },
    warning: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
    },
    error: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
    },
    neutral: {
      50: '#fafafa',
      100: '#f4f4f5',
      200: '#e4e4e7',
      300: '#d4d4d8',
      400: '#a1a1a6',
      500: '#71717a',
      600: '#52525b',
      700: '#3f3f46',
      800: '#27272a',
      900: '#18181b',
    },
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    headingScale: 1.2,
    lineHeight: 1.5,
  },
  spacing: {
    scale: 0.25,
  },
  borderRadius: 'var(--radius, 0.5rem)',
  shadows: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
};

/**
 * Dark Theme Configuration
 */
export const darkTheme: ThemeConfig = {
  ...lightTheme,
  name: 'dark',
  mode: 'dark',
};

/**
 * Available Skin Themes (Variants)
 */
export const skinThemes = {
  default: {
    id: 'default',
    name: 'Default',
    description: 'Clean and modern default theme',
    primaryColor: '#0ea5e9',
    accentColor: '#8b5cf6',
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean',
    description: 'Deep blue oceanic theme',
    primaryColor: '#06b6d4',
    accentColor: '#3b82f6',
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset',
    description: 'Warm sunset-inspired theme',
    primaryColor: '#f97316',
    accentColor: '#ec4899',
  },
  forest: {
    id: 'forest',
    name: 'Forest',
    description: 'Natural green forest theme',
    primaryColor: '#10b981',
    accentColor: '#6366f1',
  },
  midnight: {
    id: 'midnight',
    name: 'Midnight',
    description: 'Deep dark midnight theme',
    primaryColor: '#0f172a',
    accentColor: '#06b6d4',
  },
  lavender: {
    id: 'lavender',
    name: 'Lavender',
    description: 'Soft purple lavender theme',
    primaryColor: '#a78bfa',
    accentColor: '#f472b6',
  },
};

export type SkinThemeId = keyof typeof skinThemes;

/**
 * CSS Variables for Runtime Theme Switching
 */
export const generateThemeCSSVariables = (themeId: SkinThemeId) => {
  const theme = skinThemes[themeId];
  return `
    :root {
      --color-primary: ${theme.primaryColor};
      --color-accent: ${theme.accentColor};
      --color-text-primary: rgb(17, 24, 39);
      --color-text-secondary: rgb(75, 85, 99);
      --color-text-tertiary: rgb(107, 114, 128);
      --color-heading: rgb(17, 24, 39);
      --color-code: rgb(15, 23, 42);
      --color-border: rgb(226, 232, 240);
      --color-background: rgb(255, 255, 255);
      --color-surface: rgb(248, 250, 252);
    }

    [data-theme="dark"] {
      --color-text-primary: rgb(226, 232, 240);
      --color-text-secondary: rgb(148, 163, 184);
      --color-text-tertiary: rgb(100, 116, 139);
      --color-heading: rgb(241, 245, 249);
      --color-code: rgb(240, 244, 248);
      --color-border: rgb(30, 41, 59);
      --color-background: rgb(15, 23, 42);
      --color-surface: rgb(30, 41, 59);
    }
  `;
};

/**
 * Get Theme by ID
 */
export function getTheme(id: SkinThemeId) {
  return skinThemes[id] || skinThemes.default;
}

/**
 * Get All Available Themes
 */
export function getAllThemes() {
  return Object.values(skinThemes);
}

/**
 * Apply Theme to Document
 */
export function applyTheme(themeId: SkinThemeId) {
  const theme = getTheme(themeId);
  const style = document.createElement('style');
  style.id = 'theme-styles';
  style.innerHTML = generateThemeCSSVariables(themeId);
  
  const existingStyle = document.getElementById('theme-styles');
  if (existingStyle) {
    existingStyle.remove();
  }
  
  document.head.appendChild(style);
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('docs-theme', themeId);
  }
}

/**
 * Get Stored Theme Preference
 */
export function getStoredTheme(): SkinThemeId {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return 'default';
  }
  const stored = localStorage.getItem('docs-theme');
  return (stored as SkinThemeId) || 'default';
}
