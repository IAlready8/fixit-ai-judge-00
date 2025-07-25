import { useEffect, useState, useCallback } from 'react';
import { useTheme } from 'next-themes';

interface ThemeConfig {
  name: string;
  displayName: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    border: string;
    input: string;
    ring: string;
    destructive: string;
    warning: string;
    success: string;
  };
  gradients: {
    primary: string;
    secondary: string;
    hero: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  typography: {
    fontFamily: string;
    fontSize: Record<string, string>;
    fontWeight: Record<string, string>;
  };
}

interface ThemePreferences {
  adaptToTime: boolean;
  adaptToWeather: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  colorBlindMode: 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
  customColors: Partial<ThemeConfig['colors']>;
}

const defaultThemes: Record<string, ThemeConfig> = {
  light: {
    name: 'light',
    displayName: 'Light',
    colors: {
      primary: 'hsl(222, 84%, 56%)',
      secondary: 'hsl(210, 40%, 98%)',
      accent: 'hsl(210, 40%, 96%)',
      background: 'hsl(0, 0%, 100%)',
      foreground: 'hsl(222, 84%, 5%)',
      muted: 'hsl(210, 40%, 96%)',
      border: 'hsl(214, 32%, 91%)',
      input: 'hsl(214, 32%, 91%)',
      ring: 'hsl(222, 84%, 56%)',
      destructive: 'hsl(0, 84%, 60%)',
      warning: 'hsl(38, 92%, 50%)',
      success: 'hsl(142, 76%, 36%)'
    },
    gradients: {
      primary: 'linear-gradient(135deg, hsl(222, 84%, 56%) 0%, hsl(222, 84%, 46%) 100%)',
      secondary: 'linear-gradient(135deg, hsl(210, 40%, 98%) 0%, hsl(210, 40%, 94%) 100%)',
      hero: 'linear-gradient(135deg, hsl(222, 84%, 56%) 0%, hsl(267, 84%, 56%) 50%, hsl(312, 84%, 56%) 100%)'
    },
    shadows: {
      sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
    },
    typography: {
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem'
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800'
      }
    }
  },
  dark: {
    name: 'dark',
    displayName: 'Dark',
    colors: {
      primary: 'hsl(222, 84%, 65%)',
      secondary: 'hsl(217, 32%, 8
