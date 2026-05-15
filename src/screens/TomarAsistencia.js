import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';

export const TomarAsistencia = ({ navigation }) => {
  const [students, setStudents] = useState([
    { id: 1, name: 'Juan Pérez', present: null },
    { id: 2, name: 'María García', present: true },
    { id: 3, name: 'Ana Martínez', present: false },
    { id: 4, name: 'Luis Ramírez', present: null },
    { id: 5, name: 'Carlos López', present: true },
    { id: 6, name: 'Laura Torres', present: null },
    { id: 7, name: 'Pedro Sánchez', present: null },
    { id: 8, name: 'Sofia Castro', present: false },
  ]);

  const [showModal, setShowModal] = useState(false);
  const styles = useThemedStyles(({ colors, isDarkMode }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
    },
    statsCard: {
      marginBottom: spacing.lg,
    },
    statsRow: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: typography.sizes.xxl,
      fontWeight: typography.weights.bold,
    },
    presentValue: {
      color: colors.success,
    },
    absentValue: {
      color: colors.error,
    },
    pendingValue: {
      color: colors.text.secondary,
    },
    statLabel: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    sectionTitle: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.md,
    },
    studentsList: {
      gap: spacing.sm,
    },
    studentCard: {
      flexDirection: 'row',
      alignItems: 'center',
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
    studentInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    avatar: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.primary[600],
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: spacing.md,
    },
    avatarText: {
      color: colors.white,
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.bold,
    },
    studentName: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    buttons: {
      flexDirection: 'row',
      gap: spacing.sm,
    },
    attendanceButton: {
      width: 36,
      height: 36,
      borderRadius: 18,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
    },
    presentButton: {
      backgroundColor: colors.badge.success.bg,
      borderColor: colors.badge.success.border,
    },
    absentButton: {
      backgroundColor: colors.badge.error.bg,
      borderColor: colors.badge.error.border,
    },
    activePresent: {
      backgroundColor: colors.success,
    },
    activeAbsent: {
      backgroundColor: colors.error,
    },
    buttonIcon: {
      fontSize: 18,
      fontWeight: typography.weights.bold,
      color: colors.text.secondary,
    },
    saveButton: {
      backgroundColor: colors.primary[600],
      borderRadius: borderRadius.sm,
      paddingVertical: spacing.md,
      alignItems: 'center',
      marginTop: spacing.lg,
    },
    saveButtonText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: spacing.lg,
    },
    modalContent: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      width: '100%',
    },
    modalTitle: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.sm,
    },
    modalText: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
      marginBottom: spacing.md,
    },
    modalStats: {
      backgroundColor: colors.background,
      borderRadius: borderRadius.sm,
      padding: spacing.md,
      marginBottom: spacing.lg,
    },
    modalStat: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      marginBottom: spacing.xs,
    },
    modalButtons: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    cancelButton: {
      flex: 1,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.sm,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: 'center',
    },
    cancelButtonText: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
    },
    confirmButton: {
      flex: 1,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.primary[600],
      alignItems: 'center',
    },
    confirmButtonText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
  }));

  const markAttendance = (id, status) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, present: status } : s
    ));
  };

  const presentCount = students.filter(s => s.present === true).length;
  const absentCount = students.filter(s => s.present === false).length;
  const pendingCount = students.filter(s => s.present === null).length;

  const saveAttendance = () => {
    setShowModal(false);
  };

  return (
    <View style={styles.container}>
      <Header title="Tomar Asistencia" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, styles.presentValue]}>{presentCount}</Text>
              <Text style={styles.statLabel}>Presentes</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, styles.absentValue]}>{absentCount}</Text>
              <Text style={styles.statLabel}>Ausentes</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, styles.pendingValue]}>{pendingCount}</Text>
              <Text style={styles.statLabel}>Pendientes</Text>
            </View>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Lista de Estudiantes</Text>

        <View style={styles.studentsList}>
          {students.map((student) => (
            <View key={student.id} style={styles.studentCard}>
              <View style={styles.studentInfo}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>
                <Text style={styles.studentName}>{student.name}</Text>
              </View>
              
              <View style={styles.buttons}>
                <TouchableOpacity
                  style={[
                    styles.attendanceButton, 
                    styles.presentButton,
                    student.present === true && styles.activePresent
                  ]}
                  onPress={() => markAttendance(student.id, true)}
                >
                  <Text style={styles.buttonIcon}>✓</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.attendanceButton, 
                    styles.absentButton,
                    student.present === false && styles.activeAbsent
                  ]}
                  onPress={() => markAttendance(student.id, false)}
                >
                  <Text style={styles.buttonIcon}>✕</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={() => setShowModal(true)}>
          <Text style={styles.saveButtonText}>Guardar Asistencia</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirmar Asistencia</Text>
            <Text style={styles.modalText}>
              Se registrará la asistencia de {students.length} estudiantes.
            </Text>
            <View style={styles.modalStats}>
              <Text style={styles.modalStat}>✓ Presentes: {presentCount}</Text>
              <Text style={styles.modalStat}>✕ Ausentes: {absentCount}</Text>
            </View>
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.cancelButton} 
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.confirmButton}
                onPress={saveAttendance}
              >
                <Text style={styles.confirmButtonText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
