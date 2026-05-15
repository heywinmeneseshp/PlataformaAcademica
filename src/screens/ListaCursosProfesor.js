import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Header } from '../components/Header';
import { spacing, typography, borderRadius } from '../theme';
import { Feather } from '@expo/vector-icons';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockCourses = [
  { id: 1, name: 'Matemáticas I', code: 'MAT-101', students: 30, schedule: 'Lun/Mié 8:00-10:00', room: '101', progress: 65 },
  { id: 2, name: 'Física I', code: 'FIS-201', students: 25, schedule: 'Mar/Jue 10:00-12:00', room: 'Lab 2', progress: 72 },
  { id: 3, name: 'Programación I', code: 'PRO-301', students: 28, schedule: 'Vie 14:00-16:00', room: 'Lab 1', progress: 45 },
];

export const ListaCursosProfesor = ({ navigation }) => {
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    filterBar: {
      flexDirection: 'row',
      padding: spacing.lg,
      gap: spacing.sm,
    },
    filterButton: {
      flex: 1,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.card || colors.white,
      alignItems: 'center',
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
      fontWeight: typography.weights.medium,
    },
    listContent: {
      padding: spacing.lg,
      paddingTop: 0,
    },
    courseCard: {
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
    courseHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    courseIcon: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: spacing.md,
    },
    courseIconText: {
      color: colors.primary[600],
    },
    courseInfo: {
      flex: 1,
    },
    courseCode: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.bold,
      color: colors.primary[600],
    },
    courseName: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    studentBadge: {
      backgroundColor: colors.primary[600],
      borderRadius: 12,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
    },
    studentCount: {
      color: colors.white,
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.bold,
    },
    courseDetails: {
      flexDirection: 'row',
      gap: spacing.md,
      marginBottom: spacing.md,
    },
    courseDetailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    courseDetailIcon: {
      color: colors.text.secondary,
    },
    courseDetail: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    progressContainer: {
      marginBottom: spacing.md,
    },
    progressBar: {
      height: 6,
      backgroundColor: colors.background,
      borderRadius: 3,
      marginBottom: spacing.xs,
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.success,
      borderRadius: 3,
    },
    progressText: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
      textAlign: 'right',
    },
    courseActions: {
      flexDirection: 'row',
      gap: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.background,
      paddingTop: spacing.md,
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

  const [filter, setFilter] = useState('all');

  const filteredCourses = filter === 'all' 
    ? mockCourses 
    : mockCourses.filter(c => {
        if (filter === 'morning') return c.schedule.includes('8:00') || c.schedule.includes('10:00');
        if (filter === 'afternoon') return c.schedule.includes('14:00');
        return true;
      });

  return (
    <View style={styles.container}>
      <Header title="Mis Cursos" navigation={navigation} />
      
      <View style={styles.filterBar}>
        {['all', 'morning', 'afternoon'].map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && styles.filterActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === 'all' ? 'Todos' : f === 'morning' ? 'Mañana' : 'Tarde'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.courseCard}
            onPress={() => navigation.navigate('VistaCurso')}
          >
            <View style={styles.courseHeader}>
              <View style={styles.courseIcon}>
                <Feather name="book-open" size={20} style={styles.courseIconText} />
              </View>
              <View style={styles.courseInfo}>
                <Text style={styles.courseCode}>{item.code}</Text>
                <Text style={styles.courseName}>{item.name}</Text>
              </View>
              <View style={styles.studentBadge}>
                <Text style={styles.studentCount}>{item.students}</Text>
              </View>
            </View>

            <View style={styles.courseDetails}>
              <View style={styles.courseDetailRow}>
                <Feather name="calendar" size={14} style={styles.courseDetailIcon} />
                <Text style={styles.courseDetail}>{item.schedule}</Text>
              </View>
              <View style={styles.courseDetailRow}>
                <Feather name="home" size={14} style={styles.courseDetailIcon} />
                <Text style={styles.courseDetail}>{item.room}</Text>
              </View>
            </View>

            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
              </View>
              <Text style={styles.progressText}>{item.progress}% completado</Text>
            </View>

            <View style={styles.courseActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionText}>Ver Curso</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionText}>Tareas</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionText}>Asistencia</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};


