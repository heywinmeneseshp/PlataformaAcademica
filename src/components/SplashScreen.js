import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { spacing, typography } from '../src/theme';
import { useTheme } from '../theme/ThemeContext';

const { width } = Dimensions.get('window');

export const SplashScreen = ({ onFinish }) => {
  const { institutionName, isDarkMode } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const gradientColors = isDarkMode
    ? ['#1E3A5F', '#111827']
    : ['#2563EB', '#1D4ED8'];

  return (
    <LinearGradient colors={gradientColors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.iconWrapper}>
          <Feather name="book-open" size={48} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>{institutionName}</Text>
        <Text style={styles.subtitle}>Tu plataforma educativa</Text>
      </Animated.View>

      <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
        <View style={styles.loaderBar}>
          <Animated.View style={[styles.loaderProgress, { opacity: fadeAnim }]} />
        </View>
        <Text style={styles.version}>Versión 1.0.0</Text>
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  iconWrapper: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: '#FFFFFF',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.sizes.md,
    color: 'rgba(255,255,255,0.7)',
  },
  footer: {
    position: 'absolute',
    bottom: spacing.xl * 2,
    alignItems: 'center',
    width: '100%',
  },
  loaderBar: {
    width: width * 0.3,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  loaderProgress: {
    height: '100%',
    width: '60%',
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  version: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: typography.sizes.sm,
  },
});
