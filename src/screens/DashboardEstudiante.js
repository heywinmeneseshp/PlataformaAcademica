import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockCourses = [
  { id: 1, name: 'Matemáticas', code: 'MAT-101', schedule: 'Lun/Mié 8:00-10:00' },
  { id: 2, name: 'Física', code: 'FIS-201', schedule: 'Mar/Jue 10:00-12:00' },
  { id: 3, name: 'Programación', code: 'PRO-301', schedule: 'Vie 14:00-16:00' },
];

const mockTasks = [
  { id: 1, title: 'Tarea de Álgebra', dueDate: '28 Abr', course: 'Matemáticas' },
  { id: 2, title: 'Práctica Lab', dueDate: '30 Abr', course: 'Física' },
];

export const DashboardEstudiante = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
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
    taskItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: spacing.sm,
    },
    taskTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    taskCourse: {
      fontSize: typography.sizes.sm,
      marginTop: spacing.xs,
    },
    taskDate: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
    },
    coursesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
    },
    courseCard: {
      width: '47%',
      borderRadius: 12,
      padding: spacing.md,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 5,
      elevation: 3,
    },
    courseIcon: {
      fontSize: 28,
      marginBottom: spacing.sm,
    },
    courseName: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.bold,
    },
    courseCode: {
      fontSize: typography.sizes.xs,
      marginTop: spacing.xs,
    },
    courseSchedule: {
      fontSize: typography.sizes.xs,
      marginTop: spacing.xs,
    },
    attendanceRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    attendanceLabel: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    statusBadge: {
      backgroundColor: colors.badge.success.bg,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.badge.success.border,
    },
    statusText: {
      fontWeight: typography.weights.bold,
    },
  }));
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Dashboard Estudiante" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Próximas Tareas</Text>
            <TouchableOpacity>
              <Text style={[styles.viewAll, { color: colors.primary[600] }]}>Ver todas</Text>
            </TouchableOpacity>
          </View>

          <Card>
            {mockTasks.map((task, index) => (
              <View key={task.id} style={[styles.taskItem, index < mockTasks.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.background }]}>
                <View>
                  <Text style={[styles.taskTitle, { color: colors.text.primary }]}>{task.title}</Text>
                  <Text style={[styles.taskCourse, { color: colors.text.secondary }]}>{task.course}</Text>
                </View>
                <Text style={[styles.taskDate, { color: colors.text.secondary }]}>{task.dueDate}</Text>
              </View>
            ))}
          </Card>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Mis Cursos</Text>
            <TouchableOpacity>
              <Text style={[styles.viewAll, { color: colors.primary[600] }]}>Ver todos</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.coursesGrid}>
            {mockCourses.map((course) => (
              <TouchableOpacity key={course.id} style={[styles.courseCard, { backgroundColor: colors.card || colors.white }]}>
                <Feather name="book-open" size={28} color={colors.primary[600]} style={{ marginBottom: spacing.sm }} />
                <Text style={[styles.courseName, { color: colors.text.primary }]}>{course.name}</Text>
                <Text style={[styles.courseCode, { color: colors.text.secondary }]}>{course.code}</Text>
                <Text style={[styles.courseSchedule, { color: colors.text.secondary }]}>{course.schedule}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Asistencia</Text>
          </View>

          <Card>
            <View style={styles.attendanceRow}>
              <Text style={[styles.attendanceLabel, { color: colors.text.primary }]}>Estado actual:</Text>
              <View style={styles.statusBadge}>
                <Text style={[styles.statusText, { color: colors.badge.success.text }]}>Presente</Text>
              </View>
            </View>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
};
