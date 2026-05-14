import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { Header } from '../src/components/Header';
import { spacing, typography, borderRadius } from '../src/theme';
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
      backgroundColor: colors.white,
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
      backgroundColor: colors.white,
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
      backgroundColor: colors.white,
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

  const { isDarkMode } = useTheme();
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
        return { bg: isDarkMode ? '#1E3A5F' : '#DBEAFE', color: isDarkMode ? '#60A5FA' : '#2563EB', text: 'Estudiante' };
      case 'profesor':
        return { bg: isDarkMode ? '#064E3B' : '#D1FAE5', color: isDarkMode ? '#34D399' : '#16A34A', text: 'Profesor' };
      case 'admin':
        return { bg: isDarkMode ? '#451A03' : '#FEF3C7', color: isDarkMode ? '#FBBF24' : '#D97706', text: 'Admin' };
      default:
        return { bg: '#F3F4F6', color: '#6B7280', text: role };
    }
  };

  const getStatusBadge = (status) => {
    return status === 'active' 
      ? { bg: isDarkMode ? '#064E3B' : '#D1FAE5', color: isDarkMode ? '#34D399' : '#16A34A', text: 'Activo' }
      : { bg: isDarkMode ? '#450A0A' : '#FEE2E2', color: isDarkMode ? '#F87171' : '#DC2626', text: 'Inactivo' };
  };

  return (
    <View style={styles.container}>
      <Header title="Gestión de Usuarios" />
      
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre o correo..."
          value={search}
          onChangeText={setSearch}
        />
        <Feather name="search" size={18} style={styles.searchIcon} />
      </View>

      <View style={styles.tabsContainer}>
        {mockRoles.map((role) => (
          <TouchableOpacity
            key={role}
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
        <TouchableOpacity style={styles.addButton}>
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
            <TouchableOpacity style={styles.userCard}>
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
                <View style={[styles.badge, { backgroundColor: roleBadge.bg }]}>
                  <Text style={[styles.badgeText, { color: roleBadge.color }]}>{roleBadge.text}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: statusBadge.bg }]}>
                  <Text style={[styles.badgeText, { color: statusBadge.color }]}>{statusBadge.text}</Text>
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


