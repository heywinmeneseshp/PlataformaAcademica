import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors as lightColors, spacing, typography, borderRadius } from './index';
import { useInstitution } from './InstitutionContext';

const THEME_STORAGE_KEY = '@theme_mode';

const scaleColor = (hex, factor) => {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.round(((num >> 16) & 255) * factor));
  const g = Math.min(255, Math.round(((num >> 8) & 255) * factor));
  const b = Math.min(255, Math.round((num & 255) * factor));
  return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`;
};

const darkColors = {
  primary: {
    500: '#60A5FA',
    600: '#3B82F6',
    700: '#2563EB',
  },
  text: {
    primary: '#F9FAFB',
    secondary: '#9CA3AF',
  },
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
  background: '#111827',
  white: '#1F2937',
  border: '#374151',
  surface: '#1F2937',
  input: '#111827',
  button: '#3B82F6',
};

const extendedLightColors = {
  ...lightColors,
  surface: lightColors.white,
  input: lightColors.background,
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { config: instConfig } = useInstitution();

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme) {
          setIsDarkMode(savedTheme === 'dark');
        }
      } catch (error) {
        console.warn('Could not load theme preference', error);
      }
    };

    loadTheme();
  }, []);

  const setThemeMode = async (enabled) => {
    setIsDarkMode(enabled);
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, enabled ? 'dark' : 'light');
    } catch (error) {
      console.warn('Could not save theme preference', error);
    }
  };

  const instPrimary = instConfig.colors?.primary;

  const theme = useMemo(() => {
    const baseLight = { ...extendedLightColors };
    const baseDark = { ...darkColors };

    if (instPrimary) {
      const lighter = scaleColor(instPrimary, 1.4);
      const darker = scaleColor(instPrimary, 0.65);
      baseLight.primary = { ...baseLight.primary, 500: lighter, 600: instPrimary, 700: darker };
      baseDark.primary = { ...baseDark.primary, 500: lighter, 600: instPrimary, 700: darker };
    }

    return {
      colors: isDarkMode ? baseDark : baseLight,
      spacing,
      typography,
      borderRadius,
      isDarkMode,
      setThemeMode,
      toggleTheme: () => setThemeMode(!isDarkMode),
      institutionName: instConfig.name,
    };
  }, [isDarkMode, instPrimary, instConfig.name]);

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
