import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { Header } from '../components/Header';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { useTheme } from '../theme/ThemeContext';
import { Feather } from '@expo/vector-icons';

const mockUsers = [
  { id: 1, name: 'Juan Pérez', email: 'juan.perez@uni.edu', role: 'estudiante', status: 'active' },
  { id: 2, name: 'María García', email: 'maria.garcia@uni.edu', role: 'estudiante', status: 'active' },
  { id: 3, name: 'Dr. Carlos López', email: 'carlos.lopez@uni.edu', role: 'professor', status: 'active' },
  { id: 4, name: 'Ana Martínez', email: 'ana.martinez@uni.edu', role: 'estudiante', status: 'inactive' },
  { id: 5, name: 'Luis Ramírez', email: 'luis.ramirez@uni.edu', role: 'admin', status: 'active' },
];

const mockRoles = ['todos', 'estudiante', 'profesor', 'admin'];

export const GestionUsuarios = ({ navigation }) => {
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      margin: spacing.lg,
      marginBottom: spacing.md,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.md,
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
    tabsContainer: {
      flexDirection: 'row',
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.md,
      gap: spacing.sm,
    },
    tab: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.card || colors.white,
    },
    activeTab: {
      backgroundColor: colors.primary[600],
    },
    tabText: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    activeTabText: {
      color: colors.white,
    },
    statsBar: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.md,
      gap: spacing.md,
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.success,
    },
    inactiveValue: {
      color: colors.error,
    },
    statLabel: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    addButton: {
      marginLeft: 'auto',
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
    listContent: {
      padding: spacing.lg,
      paddingTop: 0,
    },
    userCard: {
      flexDirection: 'row',
      alignItems: 'center',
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
    userAvatar: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.primary[600],
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: spacing.md,
    },
    avatarText: {
      color: colors.white,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.bold,
    },
    userInfo: {
      flex: 1,
    },
    userName: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    userEmail: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: 2,
    },
    badges: {
      gap: spacing.xs,
      marginRight: spacing.sm,
    },
    badge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: 4,
      borderWidth: 1,
    },
    badgeText: {
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.medium,
    },
    editIcon: {
      fontSize: 18,
      color: colors.text.secondary,
    },
  }));

  const { colors } = useTheme();
  const [search, setSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState('todos');

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) ||
                       user.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = selectedRole === 'todos' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const getRoleBadge = (role) => {
    switch (role) {
      case 'estudiante':
        return { ...colors.badge.info, label: 'Estudiante' };
      case 'profesor':
        return { ...colors.badge.neutral, label: 'Profesor' };
      case 'admin':
        return { ...colors.badge.warning, label: 'Admin' };
      default:
        return { ...colors.badge.neutral, label: role };
    }
  };

  const getStatusBadge = (status) => {
    return status === 'active' 
      ? { ...colors.badge.success, label: 'Activo' }
      : { ...colors.badge.error, label: 'Inactivo' };
  };

  return (
    <View style={styles.container}>
      <Header title="Gestión de Usuarios" />
      
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre o correo..."
          placeholderTextColor={styles.searchIcon.color}
          value={search}
          onChangeText={setSearch}
        />
        <Feather name="search" size={18} style={styles.searchIcon} />
      </View>

      <View style={styles.tabsContainer}>
        {mockRoles.map((role) => (
          <TouchableOpacity
            key={role}
            accessibilityRole="button"
            accessibilityState={{ selected: selectedRole === role }}
            style={[styles.tab, selectedRole === role && styles.activeTab]}
            onPress={() => setSelectedRole(role)}
          >
            <Text style={[styles.tabText, selectedRole === role && styles.activeTabText]}>
              {role === 'todos' ? 'Todos' : role.charAt(0).toUpperCase() + role.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mockUsers.filter(u => u.status === 'active').length}</Text>
          <Text style={styles.statLabel}>Activos</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, styles.inactiveValue]}>{mockUsers.filter(u => u.status === 'inactive').length}</Text>
          <Text style={styles.statLabel}>Inactivos</Text>
        </View>
        <TouchableOpacity accessibilityRole="button" style={styles.addButton} onPress={() => navigation?.navigate?.('CrearUsuario')}>
          <Text style={styles.addButtonText}>+ Nuevo Usuario</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const roleBadge = getRoleBadge(item.role);
          const statusBadge = getStatusBadge(item.status);
          return (
            <TouchableOpacity accessibilityRole="button" style={styles.userCard}>
              <View style={styles.userAvatar}>
                <Text style={styles.avatarText}>
                  {item.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </Text>
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{item.name}</Text>
                <Text style={styles.userEmail}>{item.email}</Text>
              </View>
              <View style={styles.badges}>
                <View style={[styles.badge, { backgroundColor: roleBadge.bg, borderColor: roleBadge.border }]}>
                  <Text style={[styles.badgeText, { color: roleBadge.text }]}>{roleBadge.label}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: statusBadge.bg, borderColor: statusBadge.border }]}>
                  <Text style={[styles.badgeText, { color: statusBadge.text }]}>{statusBadge.label}</Text>
                </View>
              </View>
              <Feather name="edit-2" size={18} style={styles.editIcon} />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};
