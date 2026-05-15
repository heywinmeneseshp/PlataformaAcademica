import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Header } from '../components/Header';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { useTheme } from '../theme/ThemeContext';
import { useOffline } from '../hooks/useOffline';

const mockUsers = [
  { id: 1, name: 'Juan Pérez', email: 'juan@universidad.edu', role: 'estudiante', status: 'active' },
  { id: 2, name: 'Dr. García', email: 'garcia@universidad.edu', role: 'profesor', status: 'active' },
];

export const GestionUsuariosOffline = ({ navigation }) => {
  const { isDarkMode } = useTheme();
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    loading: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    offlineBanner: {
      backgroundColor: isDarkMode ? '#450A0A' : '#FEE2E2',
      padding: spacing.md,
      alignItems: 'center',
    },
    offlineText: {
      color: colors.error,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.medium,
    },
    actions: {
      flexDirection: 'row',
      padding: spacing.lg,
      alignItems: 'center',
      gap: spacing.md,
    },
    addButton: {
      backgroundColor: colors.primary[600],
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.sm,
      flex: 1,
    },
    addButtonText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      textAlign: 'center',
    },
    pendingBadge: {
      backgroundColor: isDarkMode ? '#451A03' : '#FEF3C7',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
    },
    pendingText: {
      fontSize: typography.sizes.sm,
      color: isDarkMode ? '#FBBF24' : '#D97706',
      fontWeight: typography.weights.medium,
    },
    list: {
      padding: spacing.lg,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      padding: spacing.md,
      borderRadius: borderRadius.lg,
      marginBottom: spacing.md,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    cardInfo: {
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
      marginTop: spacing.xs,
    },
    userRole: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
      marginTop: spacing.xs,
    },
    deleteButton: {
      backgroundColor: isDarkMode ? '#450A0A' : '#FEE2E2',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
    },
    deleteText: {
      color: colors.error,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.medium,
    },
  }));

  const { isOnline, pendingCount, fetchOffline, createOffline, updateOffline, deleteOffline } = useOffline();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const result = await fetchOffline('@users', async () => {
        // This would call the real API
        return { success: true, data: mockUsers };
      });
      
      if (result.success) {
        setUsers(result.data);
      }
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async () => {
    try {
      const newUser = {
        name: 'Nuevo Usuario',
        email: 'nuevo@universidad.edu',
        role: 'estudiante',
      };

      const result = await createOffline(
        'createUser',
        newUser,
        '@users',
        (data, tempId) => ({ ...data, id: tempId })
      );

      if (result.success) {
        setUsers(prev => [...prev, result.data]);
        alert(result.synced ? 'Usuario creado y sincronizado' : 'Usuario guardado offline');
      }
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      const result = await deleteOffline(
        'deleteUser',
        userId,
        '@users'
      );

      if (result.success) {
        setUsers(prev => prev.filter(u => u.id !== userId));
        alert(result.synced ? 'Usuario eliminado' : 'Se eliminará al sincronizar');
      }
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Header title="Gestión Usuarios" />
        <View style={styles.loading}>
          <Text>Cargando...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Gestión Usuarios" />
      
      {!isOnline && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>Modo offline {pendingCount > 0 && `(${pendingCount} pendientes)`}</Text>
        </View>
      )}

      <View style={styles.actions}>
        <TouchableOpacity style={styles.addButton} onPress={handleCreateUser}>
          <Text style={styles.addButtonText}>+ Crear Usuario</Text>
        </TouchableOpacity>
        {!isOnline && pendingCount > 0 && (
          <View style={styles.pendingBadge}>
            <Text style={styles.pendingText}>{pendingCount} pendientes</Text>
          </View>
        )}
      </View>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardInfo}>
              <Text style={styles.userName}>{item.name}</Text>
              <Text style={styles.userEmail}>{item.email}</Text>
              <Text style={styles.userRole}>{item.role}</Text>
            </View>
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={() => handleDeleteUser(item.id)}
            >
              <Text style={styles.deleteText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};


