import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeContext';

export const Header = ({ title, showMenu = true, showAvatar = true, onMenuPress }) => {
  const { colors, institutionName, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  const dotOpacity = pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] });

  const gradientColors = isDarkMode
    ? ['#1E3A5F', '#111827']
    : ['#2563EB', '#1D4ED8'];

  return (
    <LinearGradient colors={gradientColors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
      <View style={[styles.header, { paddingTop: spacing.md + insets.top }]}>
        {showMenu ? (
          <TouchableOpacity onPress={onMenuPress} style={styles.iconButton}>
            <Feather name="menu" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}

        <View style={styles.titleContainer}>
          <View style={styles.brandRow}>
            <Animated.View style={[styles.brandDot, { opacity: dotOpacity }]} />
            <Text style={styles.brand}>{institutionName}</Text>
          </View>
          <Text style={styles.logo}>{title}</Text>
        </View>

        {showAvatar ? (
          <View style={styles.avatar}>
            <Feather name="user" size={18} color="#FFFFFF" />
          </View>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  titleContainer: {
    alignItems: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  brandDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  brand: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  logo: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: '#FFFFFF',
  },
  iconButton: {
    padding: spacing.xs,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  placeholder: {
    width: 36,
  },
});
