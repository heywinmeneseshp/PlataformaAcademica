import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, TouchableOpacity } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../src/theme';
import { useTheme } from '../src/theme/ThemeContext';

export const usePullToRefresh = (onRefresh) => {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  }, [onRefresh]);

  const renderRefreshControl = () => (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={handleRefresh}
      colors={[colors.primary[600]]}
      tintColor={colors.primary[600]}
    />
  );

  return {
    refreshing,
    renderRefreshControl,
  };
};

export const EmptyState = ({ icon, title, message, actionText, onAction }) => {
  const { colors } = useTheme();
  
  return (
    <View style={styles.container}>
      {icon && <Text style={styles.icon}>{icon}</Text>}
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {title}
      </Text>
      {message && (
        <Text style={[styles.message, { color: colors.text.secondary }]}>
          {message}
        </Text>
      )}
      {actionText && onAction && (
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.primary[600] }]}
          onPress={onAction}
        >
          <Text style={styles.actionText}>{actionText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export const AnimatedFlatList = ({ data, renderItem, keyExtractor, onRefresh, ...props }) => {
  const { refreshing, renderRefreshControl } = usePullToRefresh(
    onRefresh || (() => new Promise(resolve => setTimeout(resolve, 1000)))
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      refreshControl={renderRefreshControl()}
      ListEmptyComponent={
        <EmptyState
          icon="📭"
          title="No hay elementos"
          message="No se encontraron elementos para mostrar"
        />
      }
      contentContainerStyle={data.length === 0 && styles.emptyContainer}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  icon: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  message: {
    fontSize: typography.sizes.md,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  actionButton: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.sm,
  },
  actionText: {
    color: colors.white,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
  },
  emptyContainer: {
    flex: 1,
  },
});
