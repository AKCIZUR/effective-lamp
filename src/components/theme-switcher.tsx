'use client';

import React from 'react';
import { Moon, Sun, Palette } from 'lucide-react';
import { useTheme } from './theme-provider';
import { getTheme, getAllThemes } from '@/lib/theme';

/**
 * Theme Switcher Component
 * Allows users to switch between different skin themes and dark mode
 */
export function ThemeSwitcher() {
  const { theme, setTheme, isDark, setIsDark, allThemes } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      {/* Main Theme Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        aria-label="Open theme settings"
        title="Theme Settings"
      >
        <Palette className="w-5 h-5" />
      </button>

      {/* Theme Menu Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-neutral-900 rounded-lg shadow-lg border border-neutral-200 dark:border-neutral-700 z-50">
          {/* Dark Mode Toggle */}
          <div className="p-4 border-b border-neutral-200 dark:border-neutral-700">
            <button
              onClick={() => setIsDark(!isDark)}
              className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <span className="flex items-center gap-2">
                {isDark ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">
                  {isDark ? 'Dark Mode' : 'Light Mode'}
                </span>
              </span>
              <div
                className={`w-10 h-6 rounded-full transition-colors ${
                  isDark ? 'bg-primary-500' : 'bg-neutral-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    isDark ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </div>
            </button>
          </div>

          {/* Skin Themes */}
          <div className="p-4">
            <h3 className="text-xs font-semibold uppercase text-neutral-500 dark:text-neutral-400 mb-3">
              Skin Theme
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {allThemes().map((skinTheme) => (
                <button
                  key={skinTheme.id}
                  onClick={() => {
                    setTheme(skinTheme.id as any);
                    setIsOpen(false);
                  }}
                  className={`p-3 rounded-lg text-sm font-medium transition-all ${
                    theme === skinTheme.id
                      ? 'ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-950'
                      : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{
                        backgroundColor: skinTheme.primaryColor,
                      }}
                    />
                    <span>{skinTheme.name}</span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    {skinTheme.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Theme Info */}
          <div className="px-4 py-3 bg-neutral-50 dark:bg-neutral-800 rounded-b-lg">
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Current theme: <strong>{getTheme(theme).name}</strong>
            </p>
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}

/**
 * Simple Dark Mode Toggle
 */
export function DarkModeToggle() {
  const { isDark, setIsDark } = useTheme();

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
}

/**
 * Skin Theme Selector Component
 */
export function SkinThemeSelector() {
  const { theme, setTheme, allThemes } = useTheme();

  return (
    <div className="flex gap-2 flex-wrap">
      {allThemes().map((skinTheme) => (
        <button
          key={skinTheme.id}
          onClick={() => setTheme(skinTheme.id as any)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            theme === skinTheme.id
              ? 'ring-2 ring-offset-2 ring-primary-500'
              : 'hover:opacity-80'
          }`}
          style={{
            backgroundColor:
              theme === skinTheme.id
                ? skinTheme.primaryColor
                : 'transparent',
            color: theme === skinTheme.id ? 'white' : 'currentColor',
            border: `2px solid ${skinTheme.primaryColor}`,
          }}
        >
          {skinTheme.name}
        </button>
      ))}
    </div>
  );
}
