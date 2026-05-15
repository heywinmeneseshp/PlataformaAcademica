import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography, borderRadius } from '../theme';
import { Feather } from '@expo/vector-icons';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { useTheme } from '../theme/ThemeContext';

const mockReportes = [
  { id: 1, title: 'Matrículas por Programa', type: 'academico', date: '26 Abr 2026', format: 'PDF' },
  { id: 2, title: 'Rendimiento Académico', type: 'academico', date: '25 Abr 2026', format: 'XLSX' },
  { id: 3, title: 'Asistencia Global', type: 'asistencia', date: '24 Abr 2026', format: 'PDF' },
  { id: 4, title: 'Estado de Pagos', type: 'financiero', date: '23 Abr 2026', format: 'PDF' },
  { id: 5, title: 'Uso del Sistema', type: 'sistema', date: '22 Abr 2026', format: 'XLSX' },
  { id: 6, title: 'Profesores por Departamento', type: 'academico', date: '20 Abr 2026', format: 'PDF' },
];

const reportesGenerados = [
  { id: 1, title: 'Informe Semestral 2026-1', date: '15 Abr 2026', downloads: 45 },
  { id: 2, title: 'Estadísticas Matrículas', date: '10 Abr 2026', downloads: 32 },
  { id: 3, title: 'Reporte de Notas', date: '05 Abr 2026', downloads: 28 },
];

export const Reportes = ({ navigation }) => {
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
    },
    statsRow: {
      flexDirection: 'row',
      gap: spacing.md,
      marginBottom: spacing.lg,
    },
    statCard: {
      flex: 1,
      alignItems: 'center',
      padding: spacing.md,
    },
    statValue: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.primary[600],
    },
    statLabel: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
      marginTop: spacing.xs,
    },
    section: {
      marginBottom: spacing.lg,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    sectionTitle: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    viewAll: {
      color: colors.primary[600],
      fontSize: typography.sizes.sm,
    },
    filterRow: {
      flexDirection: 'row',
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
    reportesList: {
      gap: spacing.md,
    },
    reporteCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    reporteInfo: {
      flex: 1,
    },
    reporteTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    reporteDate: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: spacing.xs,
    },
    reporteRight: {
      alignItems: 'flex-end',
      gap: spacing.xs,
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
    downloadButton: {
      backgroundColor: colors.primary[600],
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
    },
    downloadText: {
      color: colors.white,
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.medium,
    },
    borderBottom: {
      borderBottomWidth: 1,
      borderBottomColor: colors.background,
    },
    generadoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: spacing.sm,
    },
    generadoInfo: {
      flex: 1,
    },
    generadoTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    generadoDate: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: 2,
    },
    generadoRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    downloadsCount: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    downloadIcon: {
      color: colors.text.secondary,
    },
    exportButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      gap: spacing.sm,
      borderWidth: 1,
      borderColor: colors.primary[600],
    },
    exportIcon: {
      color: colors.primary[600],
    },
    exportText: {
      fontSize: typography.sizes.md,
      color: colors.primary[600],
      fontWeight: typography.weights.medium,
    },
  }));

  const { isDarkMode, colors } = useTheme();
  const [selectedType, setSelectedType] = useState('todos');

  const filteredReportes = selectedType === 'todos' 
    ? mockReportes 
    : mockReportes.filter(r => r.type === selectedType);

  const getTypeBadge = (type) => {
    const bg = isDarkMode ? colors.surface : colors.muted;
    switch (type) {
      case 'academico':
        return { bg, border: isDarkMode ? '#31537A' : '#BFDBFE', color: isDarkMode ? '#BFD7FF' : '#1E40AF', text: 'Académico' };
      case 'asistencia':
        return { bg, border: isDarkMode ? '#3D6654' : '#BBF7D0', color: isDarkMode ? '#B7E4CB' : '#166534', text: 'Asistencia' };
      case 'financiero':
        return { bg, border: isDarkMode ? '#7A5A2C' : '#FDE68A', color: isDarkMode ? '#F3D69B' : '#92400E', text: 'Financiero' };
      case 'sistema':
        return { bg, border: isDarkMode ? '#5B6170' : '#D8E0EA', color: isDarkMode ? '#D6DCE8' : '#475569', text: 'Sistema' };
      default:
        return { bg, border: colors.border, color: colors.text.secondary, text: type };
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Reportes Institucionales" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>1,234</Text>
            <Text style={styles.statLabel}>Estudiantes</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>89%</Text>
            <Text style={styles.statLabel}>Promedio</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>92%</Text>
            <Text style={styles.statLabel}>Asistencia</Text>
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Generar Reporte</Text>
          <View style={styles.filterRow}>
            <TouchableOpacity
              style={[styles.filterButton, selectedType === 'todos' && styles.filterActive]}
              onPress={() => setSelectedType('todos')}
            >
              <Text style={[styles.filterText, selectedType === 'todos' && styles.filterTextActive]}>Todos</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, selectedType === 'academico' && styles.filterActive]}
              onPress={() => setSelectedType('academico')}
            >
              <Text style={[styles.filterText, selectedType === 'academico' && styles.filterTextActive]}>Académico</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, selectedType === 'financiero' && styles.filterActive]}
              onPress={() => setSelectedType('financiero')}
            >
              <Text style={[styles.filterText, selectedType === 'financiero' && styles.filterTextActive]}>Financiero</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.reportesList}>
            {filteredReportes.map((reporte) => {
              const badge = getTypeBadge(reporte.type);
              return (
                <TouchableOpacity key={reporte.id} style={styles.reporteCard}>
                  <View style={styles.reporteInfo}>
                    <Text style={styles.reporteTitle}>{reporte.title}</Text>
                    <Text style={styles.reporteDate}>{reporte.date}</Text>
                  </View>
                  <View style={styles.reporteRight}>
                    <View style={[styles.badge, { backgroundColor: badge.bg, borderColor: badge.border }]}>
                      <Text style={[styles.badgeText, { color: badge.color }]}>{badge.text}</Text>
                    </View>
                    <TouchableOpacity style={styles.downloadButton}>
                      <Text style={styles.downloadText}>Generar</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Reportes Recientes</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>Ver todos</Text>
            </TouchableOpacity>
          </View>
          
          <Card>
            {reportesGenerados.map((reporte, index) => (
              <View key={reporte.id} style={[index < reportesGenerados.length - 1 && styles.borderBottom]}>
                <View style={styles.generadoRow}>
                  <View style={styles.generadoInfo}>
                    <Text style={styles.generadoTitle}>{reporte.title}</Text>
                    <Text style={styles.generadoDate}>Generado: {reporte.date}</Text>
                  </View>
                  <View style={styles.generadoRight}>
                    <Text style={styles.downloadsCount}>{reporte.downloads} ↗</Text>
                    <Feather name="download" size={18} style={styles.downloadIcon} />
                  </View>
                </View>
              </View>
            ))}
          </Card>
        </View>

        <TouchableOpacity style={styles.exportButton}>
          <Feather name="bar-chart-2" size={20} style={styles.exportIcon} />
          <Text style={styles.exportText}>Exportar Todo en ZIP</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

