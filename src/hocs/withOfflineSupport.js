import React from 'react';
import { View, StyleSheet } from 'react-native';
import { OfflineStatusBar } from '../src/components/OfflineStatusBar';
import { useTheme } from '../theme/ThemeContext';

export const withOfflineSupport = (WrappedComponent, options = {}) => {
  const { showStatusBar = true } = options;

  const OfflineSupportedComponent = (props) => {
    const { colors } = useTheme();
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {showStatusBar && <OfflineStatusBar />}
        <WrappedComponent {...props} />
      </View>
    );
  };

  OfflineSupportedComponent.displayName = `withOfflineSupport(${
    WrappedComponent.displayName || WrappedComponent.name || 'Component'
  })`;

  return OfflineSupportedComponent;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
