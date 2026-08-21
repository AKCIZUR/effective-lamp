'use client';

import SearchDialog from '@/components/search';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { ThemeProvider } from './theme-provider';
import type { ReactNode } from 'react';

export function Provider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <RootProvider search={{ SearchDialog }}>
        {children}
      </RootProvider>
    </ThemeProvider>
  );
}

export { ThemeSwitcher, DarkModeToggle, SkinThemeSelector } from './theme-switcher';
export { useTheme, useSkinTheme, useDarkMode } from './theme-provider';
