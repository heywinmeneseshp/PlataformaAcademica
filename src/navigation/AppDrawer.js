import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { spacing, typography } from '../src/theme';
import { useTheme } from '../theme/ThemeContext';

export const AppDrawer = ({ navigation, activeRoute, onNavigate }) => {
  const { colors } = useTheme();
  const menuItems = [
    { name: 'Inicio', screen: 'StudentTabs', icon: 'home' },
    { name: 'Mi Perfil', screen: 'Perfil', icon: 'user' },
    { name: 'Horario', screen: 'Horario', icon: 'calendar' },
    { name: 'Calificaciones', screen: 'Calificaciones', icon: 'bar-chart-2' },
    { name: 'Mensajes', screen: 'Mensajeria', icon: 'message-square' },
    { name: 'Pagos', screen: 'GestionPagos', icon: 'dollar-sign' },
    { name: 'Matrículas', screen: 'GestionMatriculas', icon: 'edit-3' },
    { separator: true },
    { name: 'Configuración', screen: 'Configuracion', icon: 'settings' },
    { name: 'Ayuda', screen: 'Ayuda', icon: 'help-circle' },
    { name: 'Cerrar Sesión', screen: 'Logout', icon: 'log-out' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={[styles.avatar, { backgroundColor: colors.primary[600] }]}>
          <Feather name="user" size={32} color="#FFFFFF" />
        </View>
        <Text style={[styles.userName, { color: colors.text.primary }]}>Juan Pérez</Text>
        <Text style={[styles.userRole, { color: colors.text.secondary }]}>Estudiante</Text>
      </View>

      <View style={styles.menu}>
        {menuItems.map((item, index) => {
          if (item.separator) {
            return <View key={index} style={[styles.separator, { backgroundColor: colors.border }]} />;
          }
          const isActive = activeRoute === item.screen;
          return (
            <TouchableOpacity
              key={item.screen}
              style={[
                styles.menuItem,
                isActive && { backgroundColor: colors.primary[600] }
              ]}
              onPress={() => {
                if (item.screen === 'Logout') {
                  navigation.replace('Login');
                } else if (onNavigate) {
                  onNavigate(item.screen);
                } else {
                  navigation.navigate(item.screen);
                }
              }}
            >
              <Feather name={item.icon} size={20} color={isActive ? '#FFFFFF' : colors.text.primary} />
              <Text style={[
                styles.menuText,
                { color: isActive ? '#FFFFFF' : colors.text.primary },
                isActive && styles.menuTextActive
              ]}>{item.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <Text style={[styles.version, { color: colors.text.secondary }]}>Versión 1.0.0</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: spacing.xl,
    paddingTop: spacing.xl * 2,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  userName: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  userRole: {
    fontSize: typography.sizes.sm,
    marginTop: spacing.xs,
  },
  menu: {
    flex: 1,
    padding: spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.xs,
    gap: spacing.md,
  },
  menuText: {
    fontSize: typography.sizes.md,
  },
  menuTextActive: {
    fontWeight: typography.weights.semibold,
  },
  separator: {
    height: 1,
    marginVertical: spacing.md,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
  },
  version: {
    fontSize: typography.sizes.sm,
    textAlign: 'center',
  },
});
