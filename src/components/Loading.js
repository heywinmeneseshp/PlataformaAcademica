import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Animated, Modal } from 'react-native';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeContext';

export const Loading = ({ visible = false, message = 'Cargando...' }) => {
  const { colors } = useTheme();
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.container, { backgroundColor: colors.card || colors.white }]}>
          <ActivityIndicator size="large" color={colors.primary[600]} />
          <Text style={[styles.message, { color: colors.text.primary }]}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
};

export const LoadingOverlay = ({ visible = false }) => {
  const { colors } = useTheme();
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.dotContainer]}>
          <LoadingDot delay={0} color={colors.primary[600]} />
          <LoadingDot delay={150} color={colors.primary[600]} />
          <LoadingDot delay={300} color={colors.primary[600]} />
        </View>
      </View>
    </Modal>
  );
};

const LoadingDot = ({ delay, color }) => {
  const [animValue] = React.useState(new Animated.Value(0));

  React.useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(animValue, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(animValue, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          backgroundColor: color,
          opacity: animValue,
          transform: [
            {
              scale: animValue.interpolate({
                inputRange: [0, 1],
                outputRange: [0.5, 1],
              }),
            },
          ],
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    borderRadius: 12,
    padding: spacing.xl,
    alignItems: 'center',
    minWidth: 150,
  },
  message: {
    marginTop: spacing.md,
    fontSize: typography.sizes.md,
  },
  dotContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});
