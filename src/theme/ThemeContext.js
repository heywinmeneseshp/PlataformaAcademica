import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors as lightColors, spacing, typography, borderRadius } from './index';
import { useInstitution } from './InstitutionContext';

const THEME_STORAGE_KEY = '@theme_mode';

const getUserThemeStorageKey = (userId) => `${THEME_STORAGE_KEY}:${userId}`;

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
    600: '#2563EB',
    700: '#1D4ED8',
  },
  link: '#60A5FA',
  text: {
    primary: '#F8FAFC',
    secondary: '#CBD5E1',
  },
  success: '#4ADE80',
  error: '#FCA5A5',
  warning: '#FBBF24',
  info: '#38BDF8',
  background: '#0F172A',
  white: '#FFFFFF',
  card: '#182235',
  muted: '#223047',
  border: '#334155',
  surface: '#223047',
  input: '#223047',
  button: '#2563EB',
  onPrimary: '#FFFFFF',
  status: {
    successBg: '#1F3A2E',
    warningBg: '#713F12',
    errorBg: '#4A2328',
    infoBg: '#0C4A6E',
  },
  badge: {
    neutral: { bg: '#223047', border: '#5B6170', text: '#D6DCE8' },
    info: { bg: '#223047', border: '#31537A', text: '#BFD7FF' },
    success: { bg: '#223047', border: '#3D6654', text: '#B7E4CB' },
    warning: { bg: '#223047', border: '#7A5A2C', text: '#F3D69B' },
    error: { bg: '#223047', border: '#744149', text: '#F4B6BD' },
  },
  switch: {
    activeTrack: '#1D4ED8',
    activeThumb: '#93C5FD',
    inactiveTrack: '#334155',
    inactiveThumb: '#E2E8F0',
  },
};

const extendedLightColors = {
  ...lightColors,
  card: lightColors.white,
  muted: '#EEF2F7',
  surface: '#EEF2F7',
  input: '#EEF2F7',
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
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

  const setThemeMode = async (enabled, userId) => {
    setIsDarkMode(enabled);
    try {
      const value = enabled ? 'dark' : 'light';
      await AsyncStorage.setItem(THEME_STORAGE_KEY, value);
      if (userId) {
        await AsyncStorage.setItem(getUserThemeStorageKey(userId), value);
      }
    } catch (error) {
      console.warn('Could not save theme preference', error);
    }
  };

  const loadUserTheme = async (userId) => {
    if (!userId) return;
    try {
      const savedTheme = await AsyncStorage.getItem(getUserThemeStorageKey(userId));
      if (savedTheme) {
        setIsDarkMode(savedTheme === 'dark');
      }
    } catch (error) {
      console.warn('Could not load user theme preference', error);
    }
  };

  const instPrimary = instConfig.colors?.primary;

  const theme = useMemo(() => {
    const baseLight = { ...extendedLightColors };
    const baseDark = { ...darkColors };

    if (instPrimary) {
      const lightAccent = scaleColor(instPrimary, 1.25);
      const action = scaleColor(instPrimary, 0.82);
      const darkAction = scaleColor(instPrimary, 0.68);
      baseLight.primary = { ...baseLight.primary, 500: lightAccent, 600: instPrimary, 700: action };
      baseLight.link = action;
      baseLight.button = instPrimary;
      baseLight.switch = { ...baseLight.switch, activeTrack: instPrimary };
      baseDark.primary = { ...baseDark.primary, 500: '#93C5FD', 600: darkAction, 700: scaleColor(instPrimary, 0.55) };
      baseDark.link = '#93C5FD';
      baseDark.button = darkAction;
      baseDark.switch = { ...baseDark.switch, activeTrack: baseDark.primary[700], activeThumb: baseDark.primary[500] };
    }

    return {
      colors: isDarkMode ? baseDark : baseLight,
      spacing,
      typography,
      borderRadius,
      isDarkMode,
      setThemeMode,
      loadUserTheme,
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
