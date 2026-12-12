import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_STORAGE_KEY = '@gizem_blogu_theme_mode';

export const lightColors = {
  background: '#f5f6fa',
  surface: '#ffffff',
  surfaceAlt: '#f8f9fc',
  text: '#1e272e',
  textBody: '#2f3640',
  textSecondary: '#485460',
  textMuted: '#808e9b',
  primary: '#3c40c6',
  primarySoft: '#eef0ff',
  primaryBorder: '#d6daff',
  border: '#dfe4ea',
  divider: '#eceff4',
  danger: '#eb3b5a',
  dangerSoft: '#ffeef1',
};

export const darkColors = {
  background: '#12151c',
  surface: '#1c212c',
  surfaceAlt: '#242b38',
  text: '#f1f3f8',
  textBody: '#d5dbe6',
  textSecondary: '#a6b0c3',
  textMuted: '#7d889c',
  primary: '#7c83ff',
  primarySoft: '#252a4a',
  primaryBorder: '#384070',
  border: '#2d3546',
  divider: '#2a3140',
  danger: '#ff5e7a',
  dangerSoft: '#3a2029',
};

const ThemeContext = createContext({
  isDark: false,
  colors: lightColors,
  toggleTheme: () => {},
});

// Ek Kural 7: Karanlik / aydinlik tema secimini yonetir ve AsyncStorage ile kalici saklar
export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((savedTheme) => {
        if (savedTheme === 'dark') {
          setIsDark(true);
        }
      })
      .finally(() => {
        setIsLoaded(true);
      });
  }, []);

  const toggleTheme = async (nextValue) => {
    const targetDark = typeof nextValue === 'boolean' ? nextValue : !isDark;
    setIsDark(targetDark);
    try {
      await AsyncStorage.setItem(
        THEME_STORAGE_KEY,
        targetDark ? 'dark' : 'light'
      );
    } catch (err) {
      // Depolama hatasi olsa bile arayuz temasi calismaya devam eder
    }
  };

  if (!isLoaded) {
    return null;
  }

  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDark, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
