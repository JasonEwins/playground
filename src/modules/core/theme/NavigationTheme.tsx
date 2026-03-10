import React, { createContext, useContext, ReactNode } from 'react';
import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  ThemeProvider as RNThemeProvider,
} from '@react-navigation/native';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { Colors, ColorScheme, ThemeColors } from './colors';
import { Fonts } from './fonts';

type Theme = {
  colors: ThemeColors;
  fonts: typeof Fonts;
  colorScheme: ColorScheme;
};

const ThemeContext = createContext<Theme | undefined>(undefined);

export function useTheme(): Theme {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const colorScheme = useRNColorScheme() ?? 'light';

  const navigationTheme =
    colorScheme === 'dark'
      ? {
          ...NavigationDarkTheme,
          colors: {
            ...NavigationDarkTheme.colors,
            primary: Colors.dark.tint,
            background: Colors.dark.background,
            card: Colors.dark.background,
            text: Colors.dark.text,
          },
        }
      : {
          ...NavigationDefaultTheme,
          colors: {
            ...NavigationDefaultTheme.colors,
            primary: Colors.light.tint,
            background: Colors.light.background,
            card: Colors.light.background,
            text: Colors.light.text,
          },
        };

  const theme: Theme = {
    colors: Colors[colorScheme],
    fonts: Fonts,
    colorScheme,
  };

  return (
    <ThemeContext.Provider value={theme}>
      <RNThemeProvider value={navigationTheme}>{children}</RNThemeProvider>
    </ThemeContext.Provider>
  );
}
