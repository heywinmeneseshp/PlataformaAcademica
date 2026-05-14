import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Header } from '../src/components/Header';
import { Card } from '../src/components/Card';
import { spacing, typography, borderRadius } from '../src/theme';
import { Feather } from '@expo/vector-icons';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { useTheme } from '../theme/ThemeContext';

const mockGrades = [
  { id: 1, course: 'Matemáticas I', code: 'MAT-101', partial: 'Parcial 1', grade: 85, maxGrade: 100, date: '15 Mar 2026', weight: '30%' },
  { id: 2, course: 'Matemáticas I', code: 'MAT-101', partial: 'Tarea 1', grade: 90, maxGrade: 100, date: '20 Mar 2026', weight: '10%' },
  { id: 3, course: 'Matemáticas I', code: 'MAT-101', partial: 'Laboratorio 1', grade: 95, maxGrade: 100, date: '25 Mar 2026', weight: '15%' },
  { id: 4, course: 'Física I', code: 'FIS-201', partial: 'Parcial 1', grade: 78, maxGrade: 100, date: '16 Mar 2026', weight: '30%' },
  { id: 5, course: 'Física I', code: 'FIS-201', partial: 'Práctica 1', grade: 100, maxGrade: 100, date: '21 Mar 2026', weight: '15%' },
  { id: 6, course: 'Programación I', code: 'PRO-301', partial: 'Proyecto 1', grade: 92, maxGrade: 100, date: '22 Mar 2026', weight: '25%' },
  { id: 7, course: 'Programación I', code: 'PRO-301', partial: 'Taller 1', grade: 88, maxGrade: 100, date: '27 Mar 2026', weight: '10%' },
  { id: 8, course: 'Inglés I', code: 'ING-101', partial: 'Examen 1', grade: 82, maxGrade: 100, date: '18 Mar 2026', weight: '40%' },
];

const courseSummary = [
  { code: 'MAT-101', name: 'Matemáticas I', current: 88, final: 92, credits: 4 },
  { code: 'FIS-201', name: 'Física I', current: 86, final: 90, credits: 4 },
  { code: 'PRO-301', name: 'Programación I', current: 90, final: 94, credits: 3 },
  { code: 'ING-101', name: 'Inglés I', current: 82, final: 85, credits: 2 },
];

export const Calificaciones = ({ navigation }) => {
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
    },
    summaryCard: {
      backgroundColor: colors.primary[600],
      margin: spacing.lg,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.md,
    },
    summaryHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    summaryTitle: {
      color: colors.white,
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
    },
    averageBadge: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: borderRadius.sm,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
    },
    averageValue: {
      color: colors.white,
      fontSize: typography.sizes.xxl,
      fontWeight: typography.weights.bold,
    },
    courseSummary: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    courseSummaryItem: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: borderRadius.sm,
      padding: spacing.sm,
      width: '48%',
    },
    selectedCourse: {
      backgroundColor: 'rgba(255,255,255,0.35)',
    },
    summaryCode: {
      color: colors.white,
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.bold,
    },
    summaryName: {
      color: colors.white,
      fontSize: typography.sizes.xs,
      opacity: 0.9,
      marginBottom: spacing.xs,
    },
    summaryGrades: {
      flexDirection: 'row',
      alignItems: 'baseline',
    },
    summaryCurrent: {
      color: colors.white,
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
    },
    summarySlash: {
      color: colors.white,
      opacity: 0.6,
      marginHorizontal: 2,
    },
    summaryFinal: {
      color: colors.white,
      fontSize: typography.sizes.md,
      opacity: 0.6,
    },
    filterBar: {
      flexDirection: 'row',
      paddingHorizontal: spacing.lg,
      gap: spacing.sm,
      marginBottom: spacing.md,
    },
    filterButton: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.white,
    },
    filterActive: {
      backgroundColor: colors.primary[600],
    },
    filterText: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    filterTextActive: {
      color: colors.white,
    },
    listContent: {
      padding: spacing.lg,
      paddingTop: 0,
      paddingBottom: spacing.md,
    },
    gradeCard: {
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
    gradeHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.sm,
    },
    gradeInfo: {
      flex: 1,
    },
    gradeCourse: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    gradePartial: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    gradeBadge: {
      flexDirection: 'row',
      alignItems: 'baseline',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
    },
    gradeValue: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
    },
    gradeMax: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    gradeDetails: {
      borderTopWidth: 1,
      borderTopColor: colors.background,
      paddingTop: spacing.sm,
      flexDirection: 'row',
      gap: spacing.md,
    },
    gradeDetailItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    gradeDetailIcon: {
      color: colors.text.secondary,
    },
    gradeDetail: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    legendCard: {
      margin: spacing.lg,
      marginTop: spacing.md,
      paddingTop: 0,
    },
    legendTitle: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
      marginBottom: spacing.sm,
    },
    legendGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      width: '45%',
    },
    legendDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    legendText: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
  }));
  const [selectedCourse, setSelectedCourse] = useState(null);

  const { isDarkMode } = useTheme();

  const filteredGrades = selectedCourse 
    ? mockGrades.filter(g => g.code === selectedCourse)
    : mockGrades;

  const getGradeColor = (grade) => {
    if (grade >= 90) return isDarkMode ? { bg: '#064E3B', color: '#34D399' } : { bg: '#D1FAE5', color: '#16A34A' };
    if (grade >= 80) return isDarkMode ? { bg: '#1E3A5F', color: '#60A5FA' } : { bg: '#DBEAFE', color: '#2563EB' };
    if (grade >= 70) return isDarkMode ? { bg: '#451A03', color: '#FBBF24' } : { bg: '#FEF3C7', color: '#D97706' };
    return isDarkMode ? { bg: '#450A0A', color: '#F87171' } : { bg: '#FEE2E2', color: '#DC2626' };
  };

  const overallAverage = Math.round(
    mockGrades.reduce((sum, g) => sum + g.grade, 0) / mockGrades.length
  );

  return (
    <View style={styles.container}>
      <Header title="Calificaciones" />
      
      <View style={styles.summaryCard}>
        <View style={styles.summaryHeader}>
          <Text style={styles.summaryTitle}>Promedio General</Text>
          <View style={styles.averageBadge}>
            <Text style={styles.averageValue}>{overallAverage}</Text>
          </View>
        </View>
        <View style={styles.courseSummary}>
          {courseSummary.map((course) => (
            <TouchableOpacity
              key={course.code}
              style={[
                styles.courseSummaryItem,
                selectedCourse === course.code && styles.selectedCourse
              ]}
              onPress={() => setSelectedCourse(
                selectedCourse === course.code ? null : course.code
              )}
            >
              <Text style={styles.summaryCode}>{course.code}</Text>
              <Text style={styles.summaryName}>{course.name}</Text>
              <View style={styles.summaryGrades}>
                <Text style={styles.summaryCurrent}>{course.current}</Text>
                <Text style={styles.summarySlash}>/</Text>
                <Text style={styles.summaryFinal}>{course.final}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.filterBar}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            !selectedCourse && styles.filterActive
          ]}
          onPress={() => setSelectedCourse(null)}
        >
          <Text style={[
            styles.filterText,
            !selectedCourse && styles.filterTextActive
          ]}>Todos</Text>
        </TouchableOpacity>
        {courseSummary.map((course) => (
          <TouchableOpacity
            key={course.code}
            style={[
              styles.filterButton,
              selectedCourse === course.code && styles.filterActive
            ]}
            onPress={() => setSelectedCourse(course.code)}
          >
            <Text style={[
              styles.filterText,
              selectedCourse === course.code && styles.filterTextActive
            ]}>{course.code}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredGrades}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const gradeStyle = getGradeColor(item.grade);
          return (
            <View style={styles.gradeCard}>
              <View style={styles.gradeHeader}>
                <View style={styles.gradeInfo}>
                  <Text style={styles.gradeCourse}>{item.course}</Text>
                  <Text style={styles.gradePartial}>{item.partial}</Text>
                </View>
                <View style={[
                  styles.gradeBadge,
                  { backgroundColor: gradeStyle.bg }
                ]}>
                  <Text style={[
                    styles.gradeValue,
                    { color: gradeStyle.color }
                  ]}>
                    {item.grade}
                  </Text>
                  <Text style={styles.gradeMax}>/{item.maxGrade}</Text>
                </View>
              </View>
              <View style={styles.gradeDetails}>
                <View style={styles.gradeDetailItem}>
                  <Feather name="calendar" size={14} style={styles.gradeDetailIcon} />
                  <Text style={styles.gradeDetail}>{item.date}</Text>
                </View>
                <View style={styles.gradeDetailItem}>
                  <Feather name="percent" size={14} style={styles.gradeDetailIcon} />
                  <Text style={styles.gradeDetail}>Peso: {item.weight}</Text>
                </View>
              </View>
            </View>
          );
        }}
      />

      <Card style={styles.legendCard}>
        <Text style={styles.legendTitle}>Escala de Calificaciones</Text>
        <View style={styles.legendGrid}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#16A34A' }]} />
            <Text style={styles.legendText}>90-100: Excelente</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#2563EB' }]} />
            <Text style={styles.legendText}>80-89: Bueno</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#D97706' }]} />
            <Text style={styles.legendText}>70-79: Regular</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#DC2626' }]} />
            <Text style={styles.legendText}>&lt;70: Reprobado</Text>
          </View>
        </View>
      </Card>
    </View>
  );
};
