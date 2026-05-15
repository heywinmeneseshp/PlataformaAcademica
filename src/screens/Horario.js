import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { useTheme } from '../theme/ThemeContext';

const weekDays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

const mockSchedule = [
  { id: 1, day: 'Lun', time: '8:00-10:00', course: 'Matemáticas I', code: 'MAT-101', room: '101', professor: 'Dr. García' },
  { id: 2, day: 'Lun', time: '10:00-12:00', course: 'Física I', code: 'FIS-201', room: 'Lab 2', professor: 'Dra. López' },
  { id: 3, day: 'Mar', time: '8:00-10:00', course: 'Inglés I', code: 'ING-101', room: '205', professor: 'Prof. Smith' },
  { id: 4, day: 'Mar', time: '10:00-12:00', course: 'Física I', code: 'FIS-201', room: 'Lab 2', professor: 'Dra. López' },
  { id: 5, day: 'Mié', time: '8:00-10:00', course: 'Matemáticas I', code: 'MAT-101', room: '101', professor: 'Dr. García' },
  { id: 6, day: 'Jue', time: '8:00-10:00', course: 'Inglés I', code: 'ING-101', room: '205', professor: 'Prof. Smith' },
  { id: 7, day: 'Jue', time: '10:00-12:00', course: 'Física I', code: 'FIS-201', room: 'Lab 2', professor: 'Dra. López' },
  { id: 8, day: 'Vie', time: '8:00-10:00', course: 'Inglés I', code: 'ING-101', room: '205', professor: 'Prof. Smith' },
  { id: 9, day: 'Vie', time: '14:00-16:00', course: 'Programación I', code: 'PRO-301', room: 'Lab 1', professor: 'Ing. Martínez' },
];

export const Horario = ({ navigation }) => {
  const { colors: themeColors } = useTheme();
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
    },
    dayButton: {
      flex: 1,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.1)',
    },
    dayButtonActive: {
      backgroundColor: colors.primary[600],
    },
    weekSelector: {
      flexDirection: 'row',
      paddingHorizontal: spacing.lg,
      gap: spacing.sm,
      marginTop: spacing.md,
      marginBottom: spacing.md,
    },
    dayText: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.medium,
      color: '#FFFFFF',
      opacity: 0.7,
    },
    dayTextActive: {
      color: '#FFFFFF',
      opacity: 1,
    },
    legend: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      padding: spacing.md,
      gap: spacing.md,
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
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
    content: {
      flex: 1,
      padding: spacing.lg,
      paddingBottom: spacing.md,
    },
    timeGrid: {
      gap: spacing.sm,
      marginBottom: spacing.lg,
    },
    timeRow: {
      flexDirection: 'row',
      minHeight: 54,
    },
    timeLabel: {
      width: 50,
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      paddingTop: spacing.sm,
    },
    timeSlot: {
      flex: 1,
      gap: spacing.sm,
    },
    classCode: {
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.bold,
      color: colors.primary[600],
    },
    className: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
      flex: 1,
    },
    classDetail: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    classHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      marginBottom: spacing.xs,
    },
    classDetails: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      flexWrap: 'wrap',
    },
    classMeta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      marginRight: spacing.sm,
    },
    summary: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.lg,
    },
    summaryTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.md,
    },
    summaryGrid: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    summaryItem: {
      alignItems: 'center',
    },
    summaryValue: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.primary[600],
    },
    summaryLabel: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    exportButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primary[600],
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      gap: spacing.sm,
      marginBottom: spacing.xl * 2,
      borderWidth: 0,
      borderColor: '#FFFFFF',
    },
    exportIcon: {
      fontSize: 20,
      color: '#FFFFFF',
    },
    exportText: {
      color: '#FFFFFF',
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
    },
  }));

  const [selectedDay, setSelectedDay] = useState('Lun');

  const filteredSchedule = mockSchedule.filter(s => s.day === selectedDay);

  const getCourseColor = (code) => {
    const colorMap = {
      'MAT-101': '#2563EB',
      'FIS-201': '#16A34A',
      'ING-101': '#D97706',
      'PRO-301': '#7C3AED',
    };
    return colorMap[code] || '#2563EB';
  };

  return (
    <View style={styles.container}>
      <Header title="Horario" />
      
      <View style={styles.weekSelector}>
        {weekDays.map((day) => (
          <TouchableOpacity
            key={day}
            style={[
              styles.dayButton,
              selectedDay === day && styles.dayButtonActive,
            ]}
            onPress={() => setSelectedDay(day)}
          >
            <Text style={[
              styles.dayText,
              selectedDay === day && styles.dayTextActive,
            ]}>
              {day}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#2563EB' }]} />
          <Text style={styles.legendText}>Matemáticas</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#16A34A' }]} />
          <Text style={styles.legendText}>Física</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#D97706' }]} />
          <Text style={styles.legendText}>Inglés</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#7C3AED' }]} />
          <Text style={styles.legendText}>Programación</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.timeGrid}>
          {['8:00', '10:00', '12:00', '14:00', '16:00', '18:00'].map((time, index) => (
            <View key={time} style={styles.timeRow}>
              <Text style={styles.timeLabel}>{time}</Text>
              <View style={styles.timeSlot}>
                {filteredSchedule
                  .filter(s => {
                    const startHour = parseInt(s.time.split(':')[0]);
                    const slotHour = parseInt(time);
                    return startHour === slotHour;
                  })
                  .map((classItem) => (
                    <Card
                      key={classItem.id}
                      accentColor={getCourseColor(classItem.code)}
                      style={{ marginBottom: spacing.sm }}
                    >
                      <View style={styles.classHeader}>
                        <Text style={styles.classCode}>{classItem.code}</Text>
                        <Text style={styles.className} numberOfLines={1}>{classItem.course}</Text>
                      </View>
                      <View style={styles.classDetails}>
                        <View style={styles.classMeta}>
                          <Feather name="map-pin" size={12} color={themeColors.text.secondary} />
                          <Text style={styles.classDetail}>{classItem.room}</Text>
                        </View>
                        <View style={styles.classMeta}>
                          <Feather name="user" size={12} color={themeColors.text.secondary} />
                          <Text style={styles.classDetail} numberOfLines={1}>{classItem.professor}</Text>
                        </View>
                      </View>
                    </Card>
                  ))}
              </View>
            </View>
          ))}
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Resumen Semanal</Text>
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>13</Text>
              <Text style={styles.summaryLabel}>Horas Semanales</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>4</Text>
              <Text style={styles.summaryLabel}>Cursos</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>4</Text>
              <Text style={styles.summaryLabel}>Profesores</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.exportButton}>
          <Feather name="calendar" size={20} color="#FFFFFF" />
          <Text style={styles.exportText}>Agregar a Calendario</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};
