import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockTasks = [
  { 
    id: 1, 
    title: 'Ejercicios de Álgebra', 
    course: 'Matemáticas',
    courseCode: 'MAT-101',
    dueDate: '28 Abr 2026',
    status: 'pending',
    description: 'Resolver problemas del 1 al 20 del capítulo 3',
    attachments: 2
  },
  { 
    id: 2, 
    title: 'Informe de Laboratorio', 
    course: 'Física',
    courseCode: 'FIS-201',
    dueDate: '30 Abr 2026',
    status: 'pending',
    description: 'Elaborar informe sobre experimento de péndulo simple',
    attachments: 1
  },
  { 
    id: 3, 
    title: 'Proyecto Final', 
    course: 'Programación',
    courseCode: 'PRO-301',
    dueDate: '15 May 2026',
    status: 'pending',
    description: 'Desarrollar una aplicación móvil con React Native',
    attachments: 0
  },
  { 
    id: 4, 
    title: 'Examen Parcial', 
    course: 'Matemáticas',
    courseCode: 'MAT-101',
    dueDate: '10 Abr 2026',
    status: 'graded',
    grade: '85',
    description: 'Temas: Límites y Derivadas',
    attachments: 0
  },
];

export const Tareas = ({ navigation }) => {
  const styles = useThemedStyles(({ colors, isDarkMode }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      borderRadius: borderRadius.sm,
      padding: spacing.xs,
      marginBottom: spacing.lg,
    },
    filterButton: {
      flex: 1,
      paddingVertical: spacing.sm,
      alignItems: 'center',
      borderRadius: borderRadius.sm - 2,
    },
    filterActive: {
      backgroundColor: colors.primary[600],
    },
    filterText: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      fontWeight: typography.weights.medium,
    },
    filterTextActive: {
      color: colors.white,
    },
    tasksContainer: {
      gap: spacing.md,
    },
    taskCard: {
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
    taskHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: spacing.sm,
    },
    taskInfo: {
      flex: 1,
    },
    courseBadge: {
      backgroundColor: colors.primary[600],
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: 4,
      alignSelf: 'flex-start',
      marginBottom: spacing.xs,
    },
    courseCode: {
      fontSize: typography.sizes.xs,
      color: colors.white,
      fontWeight: typography.weights.bold,
    },
    taskTitle: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    statusBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
      borderWidth: 1,
    },
    pendingBadge: {
      backgroundColor: colors.badge.error.bg,
      borderColor: colors.badge.error.border,
    },
    gradedBadge: {
      backgroundColor: colors.badge.success.bg,
      borderColor: colors.badge.success.border,
    },
    statusText: {
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.medium,
    },
    pendingText: {
      color: colors.badge.error.text,
    },
    gradedText: {
      color: colors.badge.success.text,
    },
    taskCourse: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
      marginBottom: spacing.xs,
    },
    taskDescription: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginBottom: spacing.md,
    },
    taskFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      borderTopWidth: 1,
      borderTopColor: colors.background,
      paddingTop: spacing.md,
      gap: spacing.md,
    },
    footerItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    footerIcon: {
      fontSize: 14,
      color: colors.text.secondary,
    },
    footerText: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    submitButton: {
      marginLeft: 'auto',
      backgroundColor: colors.primary[600],
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
    },
    submitText: {
      color: colors.white,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
    },
  }));

  const [filter, setFilter] = useState('all');

  const filteredTasks = filter === 'all' 
    ? mockTasks 
    : filter === 'pending'
    ? mockTasks.filter(t => t.status === 'pending')
    : mockTasks.filter(t => t.status === 'graded');

  const pendingCount = mockTasks.filter(t => t.status === 'pending').length;

  return (
    <View style={styles.container}>
      <Header title="Tareas" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.filterContainer}>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'all' && styles.filterActive]}
            onPress={() => setFilter('all')}
          >
            <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
              Todas ({mockTasks.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'pending' && styles.filterActive]}
            onPress={() => setFilter('pending')}
          >
            <Text style={[styles.filterText, filter === 'pending' && styles.filterTextActive]}>
              Pendientes ({pendingCount})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'graded' && styles.filterActive]}
            onPress={() => setFilter('graded')}
          >
            <Text style={[styles.filterText, filter === 'graded' && styles.filterTextActive]}>
              Calificadas
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tasksContainer}>
          {filteredTasks.map((task) => (
            <TouchableOpacity key={task.id} style={styles.taskCard}>
              <View style={styles.taskHeader}>
                <View style={styles.taskInfo}>
                  <View style={styles.courseBadge}>
                    <Text style={styles.courseCode}>{task.courseCode}</Text>
                  </View>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                </View>
                <View style={[
                  styles.statusBadge, 
                  task.status === 'graded' ? styles.gradedBadge : styles.pendingBadge
                ]}>
                  <Text style={[
                    styles.statusText,
                    task.status === 'graded' ? styles.gradedText : styles.pendingText
                  ]}>
                    {task.status === 'graded' ? `Calificada: ${task.grade}` : 'Pendiente'}
                  </Text>
                </View>
              </View>
              
              <Text style={styles.taskCourse}>{task.course}</Text>
              <Text style={styles.taskDescription}>{task.description}</Text>
              
              <View style={styles.taskFooter}>
                <View style={styles.footerItem}>
                  <Feather name="calendar" size={16} color={styles.footerIcon.color} />
                  <Text style={styles.footerText}>{task.dueDate}</Text>
                </View>
                {task.attachments > 0 && (
                  <View style={styles.footerItem}>
                    <Feather name="paperclip" size={16} color={styles.footerIcon.color} />
                    <Text style={styles.footerText}>{task.attachments} archivo(s)</Text>
                  </View>
                )}
                {task.status === 'pending' && (
                  <TouchableOpacity style={styles.submitButton}>
                    <Text style={styles.submitText}>Entregar</Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
