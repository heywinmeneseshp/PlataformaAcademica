import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { spacing, typography, borderRadius } from '../theme';
import { Feather } from '@expo/vector-icons';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockAudit = [
  { id: 1, user: 'Juan Pérez', action: 'Inicio de sesión', date: '26 Abr 2026', time: '8:30 AM', ip: '192.168.1.1' },
  { id: 2, user: 'Dr. García', action: 'Creó tarea: Ejercicios Álgebra', date: '26 Abr 2026', time: '9:15 AM', ip: '192.168.1.2' },
  { id: 3, user: 'Admin', action: 'Modificó usuario: María García', date: '25 Abr 2026', time: '2:30 PM', ip: '192.168.1.3' },
  { id: 4, user: 'Ana López', action: 'Realizó pago: Matrícula', date: '25 Abr 2026', time: '11:00 AM', ip: '192.168.1.4' },
  { id: 5, user: 'Sistema', action: 'Backup automático completado', date: '25 Abr 2026', time: '3:00 AM', ip: '127.0.0.1' },
  { id: 6, user: 'Dr. López', action: 'Publicó calificaciones: FIS-201', date: '24 Abr 2026', time: '4:45 PM', ip: '192.168.1.5' },
];

export const AuditoriaSistema = ({ navigation }) => {
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      padding: spacing.lg,
      backgroundColor: colors.card || colors.white,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    title: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    statsBar: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.lg,
      gap: spacing.lg,
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.primary[600],
    },
    statLabel: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    exportButton: {
      marginLeft: 'auto',
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      backgroundColor: colors.primary[600],
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
    },
    exportIcon: {
      color: colors.white,
    },
    exportText: {
      color: colors.white,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.medium,
    },
    filterBar: {
      flexDirection: 'row',
      paddingHorizontal: spacing.lg,
      gap: spacing.sm,
      marginBottom: spacing.md,
    },
    filterButton: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.card || colors.white,
    },
    filterActive: {
      backgroundColor: colors.primary[600],
    },
    filterText: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    filterTextActive: {
      color: colors.white,
    },
    listContent: {
      padding: spacing.lg,
      paddingTop: 0,
    },
    auditCard: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.md,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    auditHeader: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    avatar: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.primary[600],
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: spacing.md,
    },
    avatarText: {
      color: colors.white,
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.bold,
    },
    auditInfo: {
      flex: 1,
    },
    userName: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    actionText: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: 2,
    },
    auditTime: {
      alignItems: 'flex-end',
    },
    timeText: {
      fontSize: typography.sizes.sm,
      color: colors.text.primary,
      fontWeight: typography.weights.medium,
    },
    dateText: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    auditFooter: {
      borderTopWidth: 1,
      borderTopColor: colors.background,
      paddingTop: spacing.sm,
      marginTop: spacing.sm,
    },
    ipText: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
  }));
  const [filter, setFilter] = useState('all');

  const filteredAudit = filter === 'all' 
    ? mockAudit 
    : mockAudit.filter(a => a.user.toLowerCase().includes(filter.toLowerCase()));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Auditoría del Sistema</Text>
      </View>

      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mockAudit.length}</Text>
          <Text style={styles.statLabel}>Eventos Hoy</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>127</Text>
          <Text style={styles.statLabel}>Esta Semana</Text>
        </View>
        <TouchableOpacity style={styles.exportButton}>
          <Feather name="download" size={16} style={styles.exportIcon} />
          <Text style={styles.exportText}>Exportar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterBar}>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'all' && styles.filterActive]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>Todos</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'juan' && styles.filterActive]}
          onPress={() => setFilter('juan')}
        >
          <Text style={[styles.filterText, filter === 'juan' && styles.filterTextActive]}>Estudiantes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'dr' && styles.filterActive]}
          onPress={() => setFilter('dr')}
        >
          <Text style={[styles.filterText, filter === 'dr' && styles.filterTextActive]}>Profesores</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredAudit}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.auditCard}>
            <View style={styles.auditHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {item.user.split(' ').map(n => n[0]).join('')}
                </Text>
              </View>
              <View style={styles.auditInfo}>
                <Text style={styles.userName}>{item.user}</Text>
                <Text style={styles.actionText}>{item.action}</Text>
              </View>
              <View style={styles.auditTime}>
                <Text style={styles.timeText}>{item.time}</Text>
                <Text style={styles.dateText}>{item.date}</Text>
              </View>
            </View>
            <View style={styles.auditFooter}>
              <Text style={styles.ipText}>IP: {item.ip}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

