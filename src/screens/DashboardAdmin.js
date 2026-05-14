import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header } from '../src/components/Header';
import { Card } from '../src/components/Card';
import { spacing, typography } from '../src/theme';
import { useTheme } from '../theme/ThemeContext';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockStats = [
  { label: 'Estudiantes', value: '1,234', icon: 'users', change: '+12' },
  { label: 'Profesores', value: '89', icon: 'briefcase', change: '+3' },
  { label: 'Cursos', value: '45', icon: 'book-open', change: '+5' },
  { label: 'Matrículas', value: '892', icon: 'edit-3', change: '+28' },
];

const mockAlerts = [
  { id: 1, title: 'Pago pendiente', description: 'Juan Pérez - MAT-101', severity: 'warning', time: '2h' },
  { id: 2, title: 'Cupo lleno', description: 'PRO-301 - 30/30 estudiantes', severity: 'info', time: '5h' },
  { id: 3, title: 'Docente ausente', description: 'Dr. García - FIS-201', severity: 'error', time: '1d' },
];

export const DashboardAdmin = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
    },
    statsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
      marginBottom: spacing.lg,
    },
    statCard: {
      width: '47%',
      borderRadius: 12,
      padding: spacing.md,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    statValue: {
      fontSize: typography.sizes.xxl,
      fontWeight: typography.weights.bold,
    },
    statLabel: {
      fontSize: typography.sizes.sm,
    },
    statChange: {
      position: 'absolute',
      top: spacing.md,
      right: spacing.md,
      backgroundColor: '#D1FAE5',
      paddingHorizontal: spacing.xs,
      paddingVertical: 2,
      borderRadius: 4,
    },
    statChangeText: {
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.semibold,
    },
    section: {
      marginBottom: spacing.xl,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    sectionTitle: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
    },
    viewAll: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
    },
    alertItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: spacing.sm,
    },
    alertIndicator: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: '#FBBF24',
      marginRight: spacing.md,
    },
    warningIndicator: {
      backgroundColor: '#FBBF24',
    },
    alertInfo: {
      flex: 1,
    },
    alertTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    alertDescription: {
      fontSize: typography.sizes.sm,
      marginTop: 2,
    },
    alertTime: {
      fontSize: typography.sizes.sm,
    },
    actionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
      justifyContent: 'space-between',
    },
    actionButton: {
      width: '30%',
      borderRadius: 12,
      padding: spacing.md,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    actionIcon: {
      fontSize: 24,
      marginBottom: spacing.xs,
    },
    actionText: {
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.medium,
      textAlign: 'center',
    },
    systemStatus: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: spacing.sm,
    },
    statusItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: '#22C55E',
    },
    warningDot: {
      backgroundColor: '#F59E0B',
    },
    successDot: {
      backgroundColor: '#22C55E',
    },
    statusLabel: {
      fontSize: typography.sizes.md,
    },
    statusValue: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
    },
  }));
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Dashboard Admin" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsGrid}>
          {mockStats.map((stat, index) => (
            <View key={index} style={[styles.statCard, { backgroundColor: colors.white }]}>
              <Feather name={stat.icon} size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.statValue, { color: colors.text.primary }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.text.secondary }]}>{stat.label}</Text>
              <View style={styles.statChange}>
                <Text style={[styles.statChangeText, { color: colors.success }]}>{stat.change}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Alertas Recientes</Text>
            <TouchableOpacity>
              <Text style={[styles.viewAll, { color: colors.primary[600] }]}>Ver todas</Text>
            </TouchableOpacity>
          </View>

          <Card>
            {mockAlerts.map((alert, index) => (
              <View key={alert.id} style={[styles.alertItem, index < mockAlerts.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.background }]}>
                <View style={[
                  styles.alertIndicator,
                  alert.severity === 'warning' && styles.warningIndicator,
                  alert.severity === 'error' && { backgroundColor: colors.error },
                  alert.severity === 'info' && { backgroundColor: colors.primary[600] }
                ]} />
                <View style={styles.alertInfo}>
                  <Text style={[styles.alertTitle, { color: colors.text.primary }]}>{alert.title}</Text>
                  <Text style={[styles.alertDescription, { color: colors.text.secondary }]}>{alert.description}</Text>
                </View>
                <Text style={[styles.alertTime, { color: colors.text.secondary }]}>{alert.time}</Text>
              </View>
            ))}
          </Card>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Acciones Rápidas</Text>
          </View>

          <View style={styles.actionsGrid}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.white }]}>
              <Feather name="users" size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Gestión{'\n'}Usuarios</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.white }]}>
              <Feather name="book-open" size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Gestión{'\n'}Cursos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.white }]}>
              <Feather name="dollar-sign" size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Pagos y{'\n'}Matrículas</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.white }]}>
              <Feather name="grid" size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Salones y{'\n'}Grupos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.white }]}>
              <Feather name="settings" size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Config{'\n'}General</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.white }]}>
              <Feather name="bar-chart-2" size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Reportes{'\n'}Institución</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Estado del Sistema</Text>
          </View>

          <Card>
            <View style={styles.systemStatus}>
              <View style={styles.statusItem}>
                <View style={styles.statusDot} />
                <Text style={[styles.statusLabel, { color: colors.text.secondary }]}>Servidor</Text>
              </View>
              <Text style={[styles.statusValue, { color: colors.success }]}>● Operativo</Text>
            </View>
            <View style={[styles.systemStatus, { borderTopWidth: 1, borderTopColor: colors.background }]}>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, styles.warningDot]} />
                <Text style={[styles.statusLabel, { color: colors.text.secondary }]}>Base de Datos</Text>
              </View>
              <Text style={[styles.statusValue, { color: '#D97706' }]}>● Media</Text>
            </View>
            <View style={[styles.systemStatus, { borderTopWidth: 1, borderTopColor: colors.background }]}>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, styles.successDot]} />
                <Text style={[styles.statusLabel, { color: colors.text.secondary }]}>API</Text>
              </View>
              <Text style={[styles.statusValue, { color: colors.success }]}>● Normal</Text>
            </View>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
};

