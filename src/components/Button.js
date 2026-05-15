import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { spacing, typography, borderRadius } from '../theme';
import { useTheme } from '../theme/ThemeContext';

export const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  loading = false,
  icon,
  style,
}) => {
  const { colors, isDarkMode } = useTheme();

  const getBackgroundColor = () => {
    if (disabled) return isDarkMode ? colors.border : '#D1D5DB';
    switch (variant) {
      case 'primary': return colors.button;
      case 'secondary': return colors.card || colors.surface;
      case 'success': return colors.success;
      case 'danger': return colors.error;
      case 'outline': return 'transparent';
      default: return colors.button;
    }
  };

  const getTextColor = () => {
    if (disabled) return isDarkMode ? colors.white : colors.text.primary;
    switch (variant) {
      case 'secondary':
      case 'outline':
        return colors.link || colors.button;
      default: return colors.white;
    }
  };

  const getBorderColor = () => {
    if (variant === 'secondary') return colors.border;
    if (variant === 'outline') return colors.link || colors.button;
    return 'transparent';
  };

  const getPadding = () => {
    switch (size) {
      case 'small': return { paddingVertical: spacing.xs, paddingHorizontal: spacing.md };
      case 'large': return { paddingVertical: spacing.md, paddingHorizontal: spacing.xl };
      default: return { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg };
    }
  };

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      style={[
        styles.button,
        getPadding(),
        { backgroundColor: getBackgroundColor() },
        { borderColor: getBorderColor() },
        variant === 'secondary' && styles.secondary,
        variant === 'outline' && styles.outline,
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getTextColor()} />
      ) : (
        <>
          {icon && <Text style={styles.icon}>{icon}</Text>}
          <Text style={[styles.text, { color: getTextColor() }]}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.sm,
    gap: spacing.sm,
    minHeight: 44,
  },
  outline: {
    borderWidth: 1,
  },
  secondary: {
    borderWidth: 1,
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
  },
  icon: {
    fontSize: 16,
  },
});
