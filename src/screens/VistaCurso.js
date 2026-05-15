import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography, borderRadius } from '../theme';
import { Feather } from '@expo/vector-icons';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockCourseInfo = {
  name: 'Matemáticas',
  code: 'MAT-101',
  teacher: 'Dr. Carlos García',
  schedule: 'Lun/Mié 8:00-10:00',
  room: 'Lab 101',
  description: 'Curso de álgebra lineal y cálculo diferencial para estudiantes de ingeniería.',
};

const mockTabs = ['Información', 'Tareas', 'Materiales', 'Foro', 'Calificaciones'];

const mockTasks = [
  { id: 1, title: 'Ejercicios Capítulos 1-3', dueDate: '28 Abr', status: 'pending', grade: null },
  { id: 2, title: 'Proyecto Final', dueDate: '15 May', status: 'pending', grade: null },
  { id: 3, title: 'Examen Parcial', dueDate: '10 Abr', status: 'graded', grade: '85' },
];

const mockMaterials = [
  { id: 1, title: 'Apuntes Cálculo Diferencial', type: 'PDF', date: '20 Abr' },
  { id: 2, title: 'Presentación Límites', type: 'PPTX', date: '18 Abr' },
  { id: 3, title: 'Video: Derivadas', type: 'VIDEO', date: '15 Abr' },
];

export const VistaCurso = ({ navigation }) => {
  const styles = useThemedStyles(({ colors, isDarkMode }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
    },
    courseHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.lg,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 5,
      elevation: 3,
    },
    courseIcon: {
      marginRight: spacing.md,
      color: colors.primary[600],
    },
    courseInfo: {
      flex: 1,
    },
    courseName: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    courseCode: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
      marginTop: spacing.xs,
    },
    tabsContainer: {
      flexDirection: 'row',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.sm,
      padding: spacing.xs,
      marginBottom: spacing.md,
    },
    tab: {
      flex: 1,
      paddingVertical: spacing.sm,
      alignItems: 'center',
      borderRadius: borderRadius.sm - 2,
    },
    activeTab: {
      backgroundColor: colors.primary[600],
    },
    tabText: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
      fontWeight: typography.weights.medium,
    },
    activeTabText: {
      color: colors.white,
    },
    tabContent: {
      marginBottom: spacing.xl,
    },
    infoRow: {
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.background,
    },
    infoLabel: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginBottom: spacing.xs,
    },
    infoValue: {
      fontSize: typography.sizes.md,
      color: colors.text.primary,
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
      alignItems: 'center',
      marginBottom: spacing.xs,
    },
    taskTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
      flex: 1,
    },
    statusBadge: {
      backgroundColor: colors.badge.error.bg,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
      borderWidth: 1,
      borderColor: colors.badge.error.border,
    },
    gradedBadge: {
      backgroundColor: colors.badge.success.bg,
      borderColor: colors.badge.success.border,
    },
    statusText: {
      fontSize: typography.sizes.xs,
      color: colors.badge.error.text,
      fontWeight: typography.weights.medium,
    },
    gradedText: {
      color: colors.badge.success.text,
    },
    taskDue: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    materialCard: {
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
    materialIconWrapper: {
      marginRight: spacing.md,
    },
    materialIcon: {
      color: colors.text.secondary,
    },
    materialInfo: {
      flex: 1,
    },
    materialTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    materialDate: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: spacing.xs,
    },
    downloadIcon: {
      color: colors.text.secondary,
    },
  }));

  const [activeTab, setActiveTab] = useState('Información');

  const renderContent = () => {
    switch (activeTab) {
      case 'Información':
        return (
          <Card>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Profesor</Text>
              <Text style={styles.infoValue}>{mockCourseInfo.teacher}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Horario</Text>
              <Text style={styles.infoValue}>{mockCourseInfo.schedule}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Salón</Text>
              <Text style={styles.infoValue}>{mockCourseInfo.room}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Descripción</Text>
              <Text style={styles.infoValue}>{mockCourseInfo.description}</Text>
            </View>
          </Card>
        );
      case 'Tareas':
        return (
          <View>
            {mockTasks.map((task) => (
              <TouchableOpacity key={task.id} style={styles.taskCard}>
                <View style={styles.taskHeader}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <View style={[styles.statusBadge, task.status === 'graded' && styles.gradedBadge]}>
                    <Text style={[styles.statusText, task.status === 'graded' && styles.gradedText]}>
                      {task.status === 'graded' ? `Calificada: ${task.grade}` : 'Pendiente'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.taskDue}>Fecha límite: {task.dueDate}</Text>
              </TouchableOpacity>
            ))}
          </View>
        );
      case 'Materiales':
        return (
          <View>
            {mockMaterials.map((material) => (
              <TouchableOpacity key={material.id} style={styles.materialCard}>
                <View style={styles.materialIconWrapper}>
                  {material.type === 'PDF' ? (
                    <Feather name="file" size={28} style={styles.materialIcon} />
                  ) : material.type === 'PPTX' ? (
                    <Feather name="bar-chart-2" size={28} style={styles.materialIcon} />
                  ) : (
                    <Feather name="video" size={28} style={styles.materialIcon} />
                  )}
                </View>
                <View style={styles.materialInfo}>
                  <Text style={styles.materialTitle}>{material.title}</Text>
                  <Text style={styles.materialDate}>{material.date}</Text>
                </View>
                <Feather name="download" size={20} style={styles.downloadIcon} />
              </TouchableOpacity>
            ))}
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <Header title={mockCourseInfo.code} navigation={navigation} />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.courseHeader}>
          <Feather name="book-open" size={48} style={styles.courseIcon} />
          <View style={styles.courseInfo}>
            <Text style={styles.courseName}>{mockCourseInfo.name}</Text>
            <Text style={styles.courseCode}>{mockCourseInfo.code}</Text>
          </View>
        </View>

        <View style={styles.tabsContainer}>
          {mockTabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.tabContent}>
          {renderContent()}
        </View>
      </ScrollView>
    </View>
  );
};

