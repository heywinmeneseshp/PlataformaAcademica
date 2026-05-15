import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockCourses = [
  { id: 1, name: 'Matemáticas', code: 'MAT-101', students: 30, schedule: 'Lun/Mié 8:00-10:00' },
  { id: 2, name: 'Física', code: 'FIS-201', students: 25, schedule: 'Mar/Jue 10:00-12:00' },
  { id: 3, name: 'Programación', code: 'PRO-301', students: 28, schedule: 'Vie 14:00-16:00' },
];

const mockAttendance = [
  { id: 1, course: 'MAT-101', present: 28, absent: 2, date: 'Hoy' },
  { id: 2, course: 'FIS-201', present: 24, absent: 1, date: 'Ayer' },
];

export const DashboardProfesor = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: { flex: 1 },
    content: { flex: 1, padding: spacing.lg },
    section: { marginBottom: spacing.xl },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
    sectionTitle: { fontSize: typography.sizes.xl, fontWeight: typography.weights.bold },
    viewAll: { fontSize: typography.sizes.sm, fontWeight: typography.weights.semibold },
    coursesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
    courseCard: { width: '47%', borderRadius: 12, padding: spacing.md, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 5, elevation: 3 },
    courseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
    courseBadge: { borderRadius: 10, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
    courseBadgeText: { color: '#FFFFFF', fontSize: typography.sizes.xs, fontWeight: typography.weights.bold },
    courseName: { fontSize: typography.sizes.md, fontWeight: typography.weights.bold },
    courseCode: { fontSize: typography.sizes.sm, marginTop: spacing.xs },
    courseSchedule: { fontSize: typography.sizes.xs, marginTop: spacing.xs },
    taskItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm },
    taskIcon: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: spacing.md },
    taskInfo: { flex: 1 },
    taskTitle: { fontSize: typography.sizes.md, fontWeight: typography.weights.semibold },
    taskCourse: { fontSize: typography.sizes.sm, marginTop: spacing.xs },
    taskDate: { fontSize: typography.sizes.sm },
    attendanceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
    attendanceCourse: { fontSize: typography.sizes.md, fontWeight: typography.weights.semibold },
    attendanceDate: { fontSize: typography.sizes.sm },
    attendanceStats: { flexDirection: 'row', gap: spacing.lg },
    statItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    statValue: { fontSize: typography.sizes.md, fontWeight: typography.weights.bold },
    statLabel: { fontSize: typography.sizes.sm },
    actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, justifyContent: 'space-between' },
    actionButton: { width: '47%', borderRadius: 12, padding: spacing.md, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 },
    actionText: { fontSize: typography.sizes.sm, fontWeight: typography.weights.medium, textAlign: 'center' },
  }));
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Dashboard Profesor" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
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
                <View style={styles.courseHeader}>
                  <Feather name="book-open" size={28} color={colors.primary[600]} />
                  <View style={[styles.courseBadge, { backgroundColor: colors.primary[600] }]}>
                    <Text style={styles.courseBadgeText}>{course.students}</Text>
                  </View>
                </View>
                <Text style={[styles.courseName, { color: colors.text.primary }]}>{course.name}</Text>
                <Text style={[styles.courseCode, { color: colors.text.secondary }]}>{course.code}</Text>
                <Text style={[styles.courseSchedule, { color: colors.text.secondary }]}>{course.schedule}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Tareas Pendientes</Text>
            <TouchableOpacity>
              <Text style={[styles.viewAll, { color: colors.primary[600] }]}>Crear</Text>
            </TouchableOpacity>
          </View>

          <Card>
            <View style={styles.taskItem}>
              <View style={[styles.taskIcon, { backgroundColor: colors.background }]}>
                <Feather name="edit-3" size={20} color={colors.primary[600]} />
              </View>
              <View style={styles.taskInfo}>
                <Text style={[styles.taskTitle, { color: colors.text.primary }]}>Revisar Examen</Text>
                <Text style={[styles.taskCourse, { color: colors.text.secondary }]}>MAT-101 • 15 entregas</Text>
              </View>
              <Text style={[styles.taskDate, { color: colors.text.secondary }]}>Hoy</Text>
            </View>

            <View style={[styles.taskItem, { borderTopWidth: 1, borderTopColor: colors.background, marginTop: spacing.sm }]}>
              <View style={[styles.taskIcon, { backgroundColor: colors.background }]}>
                <Feather name="clipboard" size={20} color={colors.primary[600]} />
              </View>
              <View style={styles.taskInfo}>
                <Text style={[styles.taskTitle, { color: colors.text.primary }]}>Publicar Calificaciones</Text>
                <Text style={[styles.taskCourse, { color: colors.text.secondary }]}>FIS-201</Text>
              </View>
              <Text style={[styles.taskDate, { color: colors.text.secondary }]}>28 Abr</Text>
            </View>
          </Card>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Asistencia Reciente</Text>
          </View>

          <Card>
            {mockAttendance.map((att, index) => (
              <View key={att.id} style={[index < mockAttendance.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.background }]}>
                <View style={styles.attendanceRow}>
                  <Text style={[styles.attendanceCourse, { color: colors.text.primary }]}>{att.course}</Text>
                  <Text style={[styles.attendanceDate, { color: colors.text.secondary }]}>{att.date}</Text>
                </View>
                <View style={styles.attendanceStats}>
                  <View style={styles.statItem}>
                    <Text style={[styles.statValue, { color: colors.success }]}>{att.present}</Text>
                    <Text style={[styles.statLabel, { color: colors.text.secondary }]}>Presentes</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={[styles.statValue, { color: colors.error }]}>{att.absent}</Text>
                    <Text style={[styles.statLabel, { color: colors.text.secondary }]}>Ausentes</Text>
                  </View>
                </View>
              </View>
            ))}
          </Card>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Acciones Rápidas</Text>
          </View>

          <View style={styles.actionsGrid}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.card || colors.white }]}>
              <Feather name="check-square" size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Tomar{'\n'}Asistencia</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.card || colors.white }]}>
              <Feather name="edit-3" size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Crear{'\n'}Tarea</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.card || colors.white }]}>
              <Feather name="bar-chart-2" size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Ver{'\n'}Reportes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.card || colors.white }]}>
              <Feather name="message-square" size={24} color={colors.primary[600]} style={{ marginBottom: spacing.xs }} />
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Enviar{'\n'}Mensaje</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

