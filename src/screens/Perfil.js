import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { useTheme } from '../theme/ThemeContext';

const userInfo = {
  name: 'Juan Pérez',
  document: '1094579343',
  email: 'juan.perez@universidad.edu',
  phone: '+57 300 123 4567',
  program: 'Ingeniería de Sistemas',
  semester: '4to Semestre',
  avatar: 'JP',
  status: 'Activo',
};

const stats = {
  promedio: '4.2',
  creditos: '18',
  materias: '6',
  asistencia: '92',
};

export const Perfil = ({ navigation }) => {
  const theme = useTheme();
  const colors = theme.colors;
  const switchTrackColor = {
    false: colors.switch?.inactiveTrack || colors.border,
    true: colors.switch?.activeTrack || colors.primary[600],
  };
  const switchThumbColor = colors.switch?.activeThumb || colors.white;

  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: { flex: 1 },
    content: { flex: 1, padding: spacing.lg, paddingBottom: spacing.md },
    profileHeader: { alignItems: 'center', marginBottom: spacing.xl },
    avatar: {
      width: 80, height: 80, borderRadius: 40,
      backgroundColor: colors.primary[600],
      justifyContent: 'center', alignItems: 'center',
      marginBottom: spacing.md,
    },
    avatarText: { color: '#FFFFFF', fontSize: 28, fontWeight: typography.weights.bold },
    name: { fontSize: typography.sizes.xl, fontWeight: typography.weights.bold, color: colors.text.primary, marginBottom: spacing.xs },
    program: { fontSize: typography.sizes.sm, color: colors.text.secondary, marginBottom: spacing.sm },
    statusBadge: {
      backgroundColor: colors.success, paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs, borderRadius: 12,
    },
    statusText: { color: '#FFFFFF', fontSize: typography.sizes.xs, fontWeight: typography.weights.bold },
    statsGrid: {
      flexDirection: 'row', backgroundColor: colors.card || colors.white,
      borderRadius: 12, padding: spacing.md, marginBottom: spacing.lg,
      elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05, shadowRadius: 3,
    },
    statItem: { flex: 1, alignItems: 'center' },
    statValue: { fontSize: typography.sizes.xl, fontWeight: typography.weights.bold, color: colors.primary[600] },
    statLabel: { fontSize: typography.sizes.xs, color: colors.text.secondary, marginTop: spacing.xs },
    infoCard: { marginBottom: spacing.lg },
    sectionTitle: { fontSize: typography.sizes.md, fontWeight: typography.weights.bold, color: colors.text.primary, marginBottom: spacing.md },
    infoRow: {
      flexDirection: 'row', justifyContent: 'space-between',
      paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.background,
    },
    infoLabel: { fontSize: typography.sizes.md, color: colors.text.secondary },
    infoValue: { fontSize: typography.sizes.md, fontWeight: typography.weights.medium, color: colors.text.primary },
    menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm },
    menuLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    menuIcon: { fontSize: 18, color: colors.primary[600] },
    menuText: { fontSize: typography.sizes.md, color: colors.text.primary },
    menuSubtext: { fontSize: typography.sizes.xs, color: colors.text.secondary, marginTop: 2 },
    menuRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    menuValue: { fontSize: typography.sizes.sm, color: colors.text.secondary },
    menuArrow: { fontSize: 20, color: colors.text.secondary },
    divider: { height: 1, backgroundColor: colors.background, marginVertical: spacing.xs },
    logoutButton: {
      backgroundColor: colors.error, borderRadius: 8,
      paddingVertical: spacing.md, alignItems: 'center',
      marginTop: spacing.lg, marginBottom: spacing.md,
    },
    logoutText: { color: '#FFFFFF', fontSize: typography.sizes.md, fontWeight: typography.weights.semibold },
    version: { textAlign: 'center', fontSize: typography.sizes.sm, color: colors.text.secondary, marginBottom: spacing.xl },
  }));

  React.useEffect(() => {
    theme.loadUserTheme?.(userInfo.email);
  }, []);

  return (
    <View style={styles.container}>
      <Header title="Mi Perfil" />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{userInfo.avatar}</Text>
          </View>
          <Text style={styles.name}>{userInfo.name}</Text>
          <Text style={styles.program}>{userInfo.program}</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>{userInfo.status}</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.promedio}</Text>
            <Text style={styles.statLabel}>Promedio</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.creditos}</Text>
            <Text style={styles.statLabel}>Créditos</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.materias}</Text>
            <Text style={styles.statLabel}>Materias</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.asistencia}%</Text>
            <Text style={styles.statLabel}>Asistencia</Text>
          </View>
        </View>

        <Card style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Información Personal</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Documento</Text>
            <Text style={styles.infoValue}>CC {userInfo.document}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Correo</Text>
            <Text style={styles.infoValue}>{userInfo.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Teléfono</Text>
            <Text style={styles.infoValue}>{userInfo.phone}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Programa</Text>
            <Text style={styles.infoValue}>{userInfo.program}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Semestre</Text>
            <Text style={styles.infoValue}>{userInfo.semester}</Text>
          </View>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Acciones</Text>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Feather name="edit" size={18} color={styles.menuIcon.color} />
              <Text style={styles.menuText}>Editar Perfil</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Feather name="lock" size={18} color={styles.menuIcon.color} />
              <Text style={styles.menuText}>Cambiar Contraseña</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Feather name="bell" size={18} color={styles.menuIcon.color} />
              <Text style={styles.menuText}>Notificaciones</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <View style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Feather name={theme.isDarkMode ? 'moon' : 'sun'} size={18} color={styles.menuIcon.color} />
              <View>
                <Text style={styles.menuText}>Apariencia</Text>
                <Text style={styles.menuSubtext}>Preferencia personal de tema</Text>
              </View>
            </View>
            <View style={styles.menuRight}>
              <Text style={styles.menuValue}>{theme.isDarkMode ? 'Oscuro' : 'Claro'}</Text>
              <Switch
                value={theme.isDarkMode}
                onValueChange={(value) => theme.setThemeMode(value, userInfo.email)}
                trackColor={switchTrackColor}
                thumbColor={switchThumbColor}
              />
            </View>
          </View>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Feather name="help-circle" size={18} color={styles.menuIcon.color} />
              <Text style={styles.menuText}>Ayuda y Soporte</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Feather name="file-text" size={18} color={styles.menuIcon.color} />
              <Text style={styles.menuText}>Términos y Condiciones</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Información Académica</Text>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Feather name="scroll" size={18} color={styles.menuIcon.color} />
              <Text style={styles.menuText}>Certificado de Matrícula</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Feather name="bar-chart-2" size={18} color={styles.menuIcon.color} />
              <Text style={styles.menuText}>Historial Académico</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Feather name="award" size={18} color={styles.menuIcon.color} />
              <Text style={styles.menuText}>Distinciones</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </Card>

        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>
        <Text style={styles.version}>Versión 1.0.0</Text>
      </ScrollView>
    </View>
  );
};
