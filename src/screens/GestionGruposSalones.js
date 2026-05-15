import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { Feather } from '@expo/vector-icons';

const mockClassrooms = [
  { id: 1, name: 'Salón 101', capacity: 40, type: 'Aula', building: 'Bloque A', status: 'available' },
  { id: 2, name: 'Lab 1', capacity: 30, type: 'Laboratorio', building: 'Bloque B', status: 'occupied' },
  { id: 3, name: 'Lab 2', capacity: 25, type: 'Laboratorio', building: 'Bloque B', status: 'available' },
  { id: 4, name: 'Salón 205', capacity: 50, type: 'Aula', building: 'Bloque C', status: 'maintenance' },
  { id: 5, name: 'Auditorio', capacity: 200, type: 'Auditorio', building: 'Bloque A', status: 'available' },
];

const mockGroups = [
  { id: 1, name: 'Grupo 101-1', course: 'Matemáticas I', schedule: 'Lun/Mié 8:00-10:00', students: 35, classroom: 'Salón 101' },
  { id: 2, name: 'Grupo 201-1', course: 'Física I', schedule: 'Mar/Jue 10:00-12:00', students: 28, classroom: 'Lab 2' },
  { id: 3, name: 'Grupo 301-1', course: 'Programación I', schedule: 'Vie 14:00-16:00', students: 30, classroom: 'Lab 1' },
];

export const GestionGruposSalones = ({ navigation }) => {
  const styles = useThemedStyles(({ colors, isDarkMode }) => StyleSheet.create({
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
    tabBar: {
      flexDirection: 'row',
      padding: spacing.lg,
      gap: spacing.md,
    },
    tab: {
      flex: 1,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.card || colors.white,
      alignItems: 'center',
    },
    activeTab: {
      backgroundColor: colors.primary[600],
    },
    tabText: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
    },
    activeTabText: {
      color: colors.white,
      fontWeight: typography.weights.medium,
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
    iconContainer: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: spacing.md,
    },
    iconText: {
      fontSize: 20,
      color: colors.text.secondary,
    },
    cardInfo: {
      flex: 1,
    },
    cardTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    cardSubtitle: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: 2,
    },
    statusBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
      borderWidth: 1,
    },
    availableBadge: {
      backgroundColor: colors.badge.success.bg,
      borderColor: colors.badge.success.border,
    },
    occupiedBadge: {
      backgroundColor: colors.badge.error.bg,
      borderColor: colors.badge.error.border,
    },
    maintenanceBadge: {
      backgroundColor: colors.badge.warning.bg,
      borderColor: colors.badge.warning.border,
    },
    statusText: {
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.medium,
      color: colors.text.secondary,
    },
    badge: {
      backgroundColor: colors.primary[600],
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
    },
    badgeText: {
      color: colors.white,
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.medium,
    },
    cardDetails: {
      borderTopWidth: 1,
      borderTopColor: colors.background,
      paddingTop: spacing.sm,
      gap: spacing.xs,
      marginBottom: spacing.sm,
    },
    detailRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    detailIcon: {
      color: colors.text.secondary,
    },
    detailText: {
      fontSize: typography.sizes.sm,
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
      flex: 1,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: 'center',
    },
    actionText: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
  }));
  const [activeTab, setActiveTab] = useState('salones');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Grupos y Salones</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Nuevo</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'salones' && styles.activeTab]}
          onPress={() => setActiveTab('salones')}
        >
          <Text style={[styles.tabText, activeTab === 'salones' && styles.activeTabText]}>Salones</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'grupos' && styles.activeTab]}
          onPress={() => setActiveTab('grupos')}
        >
          <Text style={[styles.tabText, activeTab === 'grupos' && styles.activeTabText]}>Grupos</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'salones' ? (
        <FlatList
          data={mockClassrooms}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.iconContainer}>
                  <Feather name="home" size={20} style={styles.iconText} />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  <Text style={styles.cardSubtitle}>{item.type} • {item.building}</Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  item.status === 'available' ? styles.availableBadge :
                  item.status === 'occupied' ? styles.occupiedBadge : styles.maintenanceBadge
                ]}>
                  <Text style={styles.statusText}>
                    {item.status === 'available' ? 'Disponible' : 
                     item.status === 'occupied' ? 'Ocupado' : 'Mantenimiento'}
                  </Text>
                </View>
              </View>
              <View style={styles.cardDetails}>
                <View style={styles.detailRow}>
                  <Feather name="users" size={14} style={styles.detailIcon} />
                  <Text style={styles.detailText}> Capacidad: {item.capacity} estudiantes</Text>
                </View>
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionText}>Horario</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      ) : (
        <FlatList
          data={mockGroups}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.iconContainer}>
                  <Feather name="users" size={20} style={styles.iconText} />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  <Text style={styles.cardSubtitle}>{item.course}</Text>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.students} alum.</Text>
                </View>
              </View>
              <View style={styles.cardDetails}>
                <View style={styles.detailRow}>
                  <Feather name="calendar" size={14} style={styles.detailIcon} />
                  <Text style={styles.detailText}> {item.schedule}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Feather name="home" size={14} style={styles.detailIcon} />
                  <Text style={styles.detailText}> {item.classroom}</Text>
                </View>
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionText}>Ver</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionText}>Estudiantes</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
};

