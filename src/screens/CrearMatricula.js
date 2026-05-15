import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockStudents = [
  { id: 1, name: 'Juan Pérez', document: '1094579343' },
  { id: 2, name: 'María García', document: '1094579344' },
  { id: 3, name: 'Pedro Martínez', document: '1094579345' },
];

const mockCourses = [
  { id: 1, name: 'Matemáticas I', code: 'MAT-101', credits: 4 },
  { id: 2, name: 'Física I', code: 'FIS-201', credits: 4 },
  { id: 3, name: 'Programación I', code: 'PRO-301', credits: 3 },
];

export const CrearMatricula = ({ navigation }) => {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [period, setPeriod] = useState('2026-1');
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: spacing.lg,
      backgroundColor: colors.card || colors.white,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    backButton: {
      color: colors.primary[600],
      fontSize: typography.sizes.md,
      width: 60,
    },
    title: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    placeholder: {
      width: 60,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
    },
    section: {
      marginBottom: spacing.lg,
    },
    label: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
      marginBottom: spacing.xs,
    },
    selectButton: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.sm,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
    },
    selectText: {
      fontSize: typography.sizes.md,
      color: colors.text.primary,
    },
    placeholderText: {
      color: colors.text.secondary,
    },
    selectIcon: {
      fontSize: 12,
      color: colors.text.secondary,
    },
    pickerContainer: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.sm,
      borderWidth: 1,
      borderColor: colors.border,
    },
    pickerButton: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },
    pickerText: {
      fontSize: typography.sizes.md,
      color: colors.text.primary,
    },
    pickerArrow: {
      fontSize: 12,
      color: colors.text.secondary,
    },
    toggleContainer: {
      flexDirection: 'row',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.sm,
      padding: spacing.xs,
      borderWidth: 1,
      borderColor: colors.border,
    },
    toggleButton: {
      flex: 1,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm - 2,
      alignItems: 'center',
    },
    toggleActive: {
      backgroundColor: colors.primary[600],
    },
    toggleText: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    toggleTextActive: {
      color: colors.white,
      fontWeight: typography.weights.semibold,
    },
    createButton: {
      backgroundColor: colors.primary[600],
      borderRadius: borderRadius.sm,
      paddingVertical: spacing.md,
      alignItems: 'center',
      marginBottom: spacing.xl,
    },
    disabledButton: {
      backgroundColor: colors.text.secondary,
    },
    createButtonText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: colors.card || colors.white,
      borderTopLeftRadius: borderRadius.lg,
      borderTopRightRadius: borderRadius.lg,
      padding: spacing.lg,
      maxHeight: '60%',
    },
    modalTitle: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.md,
    },
    modalOption: {
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.background,
    },
    modalOptionText: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    modalOptionSubtext: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: 2,
    },
    closeButton: {
      marginTop: spacing.md,
      paddingVertical: spacing.md,
      alignItems: 'center',
    },
    closeButtonText: {
      color: colors.primary[600],
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
    },
    successModal: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.xl,
      alignItems: 'center',
      margin: spacing.lg,
    },
    successIconStyle: {
      color: colors.success,
      marginBottom: spacing.md,
    },
    successTitle: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.sm,
    },
    successText: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
      textAlign: 'center',
      marginBottom: spacing.lg,
    },
    successButton: {
      backgroundColor: colors.primary[600],
      borderRadius: borderRadius.sm,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
    },
    successButtonText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
  }));

  const handleCreate = () => {
    setShowSuccess(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Crear Matrícula</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.label}>Estudiante *</Text>
          <TouchableOpacity 
            style={styles.selectButton}
            onPress={() => setShowStudentModal(true)}
          >
            <Text style={[
              styles.selectText,
              !selectedStudent && styles.placeholderText
            ]}>
              {selectedStudent ? selectedStudent.name : 'Seleccionar estudiante'}
            </Text>
            <Text style={styles.selectIcon}>▼</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Curso *</Text>
          <TouchableOpacity 
            style={styles.selectButton}
            onPress={() => setShowCourseModal(true)}
          >
            <Text style={[
              styles.selectText,
              !selectedCourse && styles.placeholderText
            ]}>
              {selectedCourse ? `${selectedCourse.name} (${selectedCourse.code})` : 'Seleccionar curso'}
            </Text>
            <Text style={styles.selectIcon}>▼</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Período Académico</Text>
          <View style={styles.pickerContainer}>
            <TouchableOpacity style={styles.pickerButton}>
              <Text style={styles.pickerText}>{period}</Text>
              <Text style={styles.pickerArrow}>▼</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Modalidad</Text>
          <View style={styles.toggleContainer}>
            <TouchableOpacity style={[styles.toggleButton, styles.toggleActive]}>
              <Text style={[styles.toggleText, styles.toggleTextActive]}>Presencial</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toggleButton}>
              <Text style={styles.toggleText}>Virtual</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Horario Preferido</Text>
          <View style={styles.toggleContainer}>
            <TouchableOpacity style={[styles.toggleButton, styles.toggleActive]}>
              <Text style={[styles.toggleText, styles.toggleTextActive]}>Diurno</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toggleButton}>
              <Text style={styles.toggleText}>Nocturno</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity 
          style={[
            styles.createButton,
            (!selectedStudent || !selectedCourse) && styles.disabledButton
          ]}
          onPress={handleCreate}
          disabled={!selectedStudent || !selectedCourse}
        >
          <Text style={styles.createButtonText}>Crear Matrícula</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showStudentModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Seleccionar Estudiante</Text>
            {mockStudents.map((student) => (
              <TouchableOpacity
                key={student.id}
                style={styles.modalOption}
                onPress={() => {
                  setSelectedStudent(student);
                  setShowStudentModal(false);
                }}
              >
                <Text style={styles.modalOptionText}>{student.name}</Text>
                <Text style={styles.modalOptionSubtext}>CC {student.document}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowStudentModal(false)}
            >
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={showCourseModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Seleccionar Curso</Text>
            {mockCourses.map((course) => (
              <TouchableOpacity
                key={course.id}
                style={styles.modalOption}
                onPress={() => {
                  setSelectedCourse(course);
                  setShowCourseModal(false);
                }}
              >
                <Text style={styles.modalOptionText}>{course.name}</Text>
                <Text style={styles.modalOptionSubtext}>{course.code} • {course.credits} créditos</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowCourseModal(false)}
            >
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={showSuccess} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.successModal}>
            <Feather name="check-circle" size={48} style={styles.successIconStyle} />
            <Text style={styles.successTitle}>Matrícula Creada</Text>
            <Text style={styles.successText}>
              La matrícula para {selectedStudent?.name} en {selectedCourse?.name} ha sido creada exitosamente
            </Text>
            <TouchableOpacity
              style={styles.successButton}
              onPress={() => {
                setShowSuccess(false);
                navigation.goBack();
              }}
            >
              <Text style={styles.successButtonText}>Aceptar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};