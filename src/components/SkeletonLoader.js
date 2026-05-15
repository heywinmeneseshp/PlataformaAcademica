import React, { useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { spacing } from '../theme';
import { useTheme } from '../theme/ThemeContext';

export const SkeletonLoader = ({ style, width, height, borderRadius: customRadius }) => {
  const { colors } = useTheme();
  const animatedValue = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <Animated.View
      style={[
        {
          width: width || '100%',
          height: height || 20,
          borderRadius: customRadius || 8,
          opacity,
          backgroundColor: colors.border,
        },
        style,
      ]}
    />
  );
};

export const SkeletonCard = () => {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.card || colors.white }]}>
      <View style={styles.headerRow}>
        <SkeletonLoader width={40} height={40} customRadius={20} />
        <View style={styles.headerText}>
          <SkeletonLoader width="60%" height={16} />
          <SkeletonLoader width="40%" height={12} />
        </View>
      </View>
      <SkeletonLoader width="100%" height={200} style={{ marginTop: spacing.md }} />
      <View style={styles.footerRow}>
        <SkeletonLoader width={80} height={32} />
        <SkeletonLoader width={80} height={32} />
      </View>
    </View>
  );
};

export const SkeletonList = ({ count = 3 }) => {
  return (
    <View style={styles.list}>
      {Array(count).fill(0).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    flex: 1,
    marginLeft: spacing.md,
    gap: spacing.xs,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.md,
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  list: {
    padding: spacing.lg,
  },
});
