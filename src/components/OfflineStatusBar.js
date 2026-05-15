import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import NetInfo from '@react-native-community/netinfo';
import offlineService from '../services/offlineService';

export const OfflineStatusBar = () => {
  const { colors } = useTheme();
  const [isOnline, setIsOnline] = useState(true);
  const [showDetails, setShowDetails] = useState(false);
  const [pendingSync, setPendingSync] = useState(0);
  const [lastSync, setLastSync] = useState(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsOnline(state.isConnected && state.isInternetReachable !== false);
    });
    loadSyncInfo();
    return () => unsubscribe();
  }, []);

  const loadSyncInfo = async () => {
    const queue = await offlineService.getSyncQueue();
    setPendingSync(queue.length);
    const lastSyncTime = await offlineService.getLastSync();
    setLastSync(lastSyncTime);
  };

  const handleSync = async () => {
    await offlineService.syncAll();
    await loadSyncInfo();
  };

  if (isOnline && pendingSync === 0) return null;

  return (
    <>
      <TouchableOpacity
        style={[
          styles.container,
          isOnline ? styles.onlineWithPending : styles.offline
        ]}
        onPress={() => setShowDetails(true)}
      >
        <Text style={styles.icon}>
          {isOnline ? (pendingSync > 0 ? '🔄' : '✅') : '📴'}
        </Text>
        <Text style={[styles.text, { color: colors.text.primary }]}>
          {isOnline
            ? (pendingSync > 0 ? `Sincronizando (${pendingSync})` : 'En línea')
            : 'Sin conexión'}
        </Text>
      </TouchableOpacity>

      <Modal visible={showDetails} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card || colors.white }]}>
            <Text style={[styles.modalTitle, { color: colors.text.primary }]}>Estado de Conexión</Text>

            <View style={styles.statusRow}>
              <Text style={styles.statusIcon}>
                {isOnline ? '✅' : '❌'}
              </Text>
              <View style={styles.statusInfo}>
                <Text style={[styles.statusText, { color: colors.text.primary }]}>
                  {isOnline ? 'En línea' : 'Sin conexión'}
                </Text>
                <Text style={[styles.statusSubtext, { color: colors.text.secondary }]}>
                  {isOnline
                    ? 'Los datos se sincronizan automáticamente'
                    : 'Los cambios se guardarán localmente'}
                </Text>
              </View>
            </View>

            {pendingSync > 0 && (
              <View style={[styles.syncSection, { backgroundColor: colors.background }]}>
                <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Operaciones pendientes</Text>
                <Text style={[styles.pendingCount, { color: colors.text.secondary }]}>{pendingSync} operaciones</Text>
                {isOnline && (
                  <TouchableOpacity
                    style={[styles.syncButton, { backgroundColor: colors.primary[600] }]}
                    onPress={handleSync}
                  >
                    <Text style={styles.syncButtonText}>Sincronizar ahora</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}

            {lastSync && (
              <View style={[styles.syncSection, { backgroundColor: colors.background }]}>
                <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Última sincronización</Text>
                <Text style={[styles.syncTime, { color: colors.text.secondary }]}>{new Date(lastSync).toLocaleString()}</Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowDetails(false)}
            >
              <Text style={[styles.closeButtonText, { color: colors.primary[600] }]}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  onlineWithPending: {
    backgroundColor: '#FEF3C7',
  },
  offline: {
    backgroundColor: '#FEE2E2',
  },
  icon: {
    fontSize: 16,
  },
  text: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: spacing.lg,
  },
  modalTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.lg,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  statusIcon: {
    fontSize: 32,
  },
  statusInfo: {
    flex: 1,
  },
  statusText: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
  },
  statusSubtext: {
    fontSize: typography.sizes.sm,
    marginTop: spacing.xs,
  },
  syncSection: {
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    marginBottom: spacing.sm,
  },
  pendingCount: {
    fontSize: typography.sizes.sm,
    marginBottom: spacing.sm,
  },
  syncTime: {
    fontSize: typography.sizes.sm,
  },
  syncButton: {
    borderRadius: 8,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  syncButtonText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
  },
  closeButton: {
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
  },
});
