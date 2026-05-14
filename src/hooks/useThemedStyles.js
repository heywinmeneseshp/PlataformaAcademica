import React, { useMemo } from 'react';
import { useTheme } from '../theme/ThemeContext';

export const useThemedStyles = (factory) => {
  const theme = useTheme();
  return useMemo(() => factory(theme), [theme, factory]);
};
