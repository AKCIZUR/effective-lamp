'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { SkinThemeId } from '@/lib/theme';
import { getStoredTheme, applyTheme, getAllThemes } from '@/lib/theme';

interface ThemeContextType {
  theme: SkinThemeId;
  setTheme: (theme: SkinThemeId) => void;
  isDark: boolean;
  setIsDark: (isDark: boolean) => void;
  allThemes: typeof getAllThemes;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<SkinThemeId>('default');
  const [isDark, setIsDarkState] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage on mount
  useEffect(() => {
    const stored = getStoredTheme();
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    setThemeState(stored);
    setIsDarkState(prefersDark);
    applyTheme(stored);

    if (prefersDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    setMounted(true);
  }, []);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDarkState(e.matches);
      if (e.matches) {
        document.documentElement.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.setAttribute('data-theme', 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleSetTheme = (newTheme: SkinThemeId) => {
    setThemeState(newTheme);
    applyTheme(newTheme);
    document.documentElement.setAttribute('data-skin', newTheme);
  };

  const handleSetDark = (dark: boolean) => {
    setIsDarkState(dark);
    if (dark) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  };

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme: handleSetTheme,
        isDark,
        setIsDark: handleSetDark,
        allThemes: getAllThemes,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook to use theme context
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

/**
 * Hook to get current skin theme
 */
export function useSkinTheme() {
  const { theme } = useTheme();
  return theme;
}

/**
 * Hook to get dark mode status
 */
export function useDarkMode() {
  const { isDark, setIsDark } = useTheme();
  return { isDark, setIsDark };
}
