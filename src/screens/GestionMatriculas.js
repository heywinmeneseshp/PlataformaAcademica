import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { useTheme } from '../theme/ThemeContext';
import { Feather } from '@expo/vector-icons';

const mockEnrollments = [
  { id: 1, student: 'Juan Pérez', document: '1094579343', program: 'Ingeniería de Sistemas', semester: 4, status: 'active', date: '15 Ene 2026' },
  { id: 2, student: 'María García', document: '1094579344', program: 'Ingeniería Civil', semester: 2, status: 'active', date: '16 Ene 2026' },
  { id: 3, student: 'Pedro Martínez', document: '1094579345', program: 'Medicina', semester: 6, status: 'pending', date: '18 Ene 2026' },
  { id: 4, student: 'Ana López', document: '1094579346', program: 'Derecho', semester: 1, status: 'cancelled', date: '20 Ene 2026' },
];

export const GestionMatriculas = ({ navigation }) => {
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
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
    addButton: {
      backgroundColor: colors.primary[600],
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
    },
    addButtonText: {
      color: colors.white,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      margin: spacing.lg,
      marginBottom: spacing.md,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.sm,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    searchInput: {
      flex: 1,
      paddingVertical: spacing.md,
      fontSize: typography.sizes.md,
      color: colors.text.primary,
    },
    searchIcon: {
      fontSize: 18,
      color: colors.text.secondary,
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
    card: {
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
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.sm,
    },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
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
    cardInfo: {
      flex: 1,
    },
    studentName: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    studentDoc: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    badge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: 4,
      borderWidth: 1,
    },
    badgeText: {
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.medium,
    },
    cardDetails: {
      flexDirection: 'row',
      marginBottom: spacing.md,
      gap: spacing.sm,
    },
    detailText: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    detailSeparator: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    cardActions: {
      flexDirection: 'row',
      gap: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.background,
      paddingTop: spacing.sm,
    },
    actionButton: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
      borderWidth: 1,
      borderColor: colors.border,
    },
    actionText: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    approveButton: {
      backgroundColor: colors.success,
      borderColor: colors.success,
    },
    approveText: {
      color: colors.white,
      fontWeight: typography.weights.medium,
    },
  }));
  const { colors } = useTheme();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = mockEnrollments.filter(e => {
    const matchesSearch = e.student.toLowerCase().includes(search.toLowerCase()) ||
                         e.document.includes(search);
    const matchesFilter = filter === 'all' || e.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return { ...colors.badge.success, label: 'Activa' };
      case 'pending': return { ...colors.badge.warning, label: 'Pendiente' };
      case 'cancelled': return { ...colors.badge.error, label: 'Cancelada' };
      default: return { ...colors.badge.neutral, label: status };
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Gestión de Matrículas</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Nueva</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre o documento..."
          placeholderTextColor={styles.searchIcon.color}
          value={search}
          onChangeText={setSearch}
        />
        <Feather name="search" size={18} style={styles.searchIcon} />
      </View>

      <View style={styles.filterBar}>
        {['all', 'active', 'pending', 'cancelled'].map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && styles.filterActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === 'all' ? 'Todas' : f === 'active' ? 'Activas' : f === 'pending' ? 'Pendientes' : 'Canceladas'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const badge = getStatusBadge(item.status);
          return (
            <TouchableOpacity style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {item.student.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.studentName}>{item.student}</Text>
                  <Text style={styles.studentDoc}>CC {item.document}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: badge.bg, borderColor: badge.border }]}>
                  <Text style={[styles.badgeText, { color: badge.text }]}>{badge.label}</Text>
                </View>
              </View>
              <View style={styles.cardDetails}>
                <Text style={styles.detailText}>{item.program}</Text>
                <Text style={styles.detailSeparator}>•</Text>
                <Text style={styles.detailText}>Semestre {item.semester}</Text>
                <Text style={styles.detailSeparator}>•</Text>
                <Text style={styles.detailText}>{item.date}</Text>
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionText}>Ver</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionText}>Editar</Text>
                </TouchableOpacity>
                {item.status === 'pending' && (
                  <TouchableOpacity style={[styles.actionButton, styles.approveButton]}>
                    <Text style={styles.approveText}>Aprobar</Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};
