import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { Header } from '../components/Header';
import { Feather } from '@expo/vector-icons';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockCourses = [
  { id: 1, name: 'Matemáticas', code: 'MAT-101' },
  { id: 2, name: 'Física', code: 'FIS-201' },
  { id: 3, name: 'Programación', code: 'PRO-301' },
];

export const CrearTarea = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [dueDate, setDueDate] = useState('');
  const [points, setPoints] = useState('100');
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
    },
    section: {
      marginBottom: spacing.lg,
    },
    halfSection: {
      width: '48%',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    label: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
      marginBottom: spacing.xs,
    },
    input: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.sm,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      fontSize: typography.sizes.md,
      color: colors.text.primary,
      borderWidth: 1,
      borderColor: colors.border,
    },
    textArea: {
      height: 100,
      textAlignVertical: 'top',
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
    fileButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.sm,
      padding: spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
      borderStyle: 'dashed',
      gap: spacing.sm,
    },
    fileIconStyle: {
      color: colors.primary[600],
    },
    fileText: {
      fontSize: typography.sizes.md,
      color: colors.primary[600],
    },
    actions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: spacing.lg,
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
    createButton: {
      flex: 1,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.primary[600],
      alignItems: 'center',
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
    courseOption: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.background,
    },
    courseOptionText: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    courseCodeText: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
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
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.sm,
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
      <Header title="Crear Tarea" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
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
          <Text style={styles.label}>Título de la Tarea *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: Ejercicios del Capítulo 1"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Instrucciones detalladas de la tarea..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.section, styles.halfSection]}>
            <Text style={styles.label}>Fecha Límite *</Text>
            <TextInput
              style={styles.input}
              placeholder="28 Abr 2026"
              value={dueDate}
              onChangeText={setDueDate}
            />
          </View>

          <View style={[styles.section, styles.halfSection]}>
            <Text style={styles.label}>Puntos</Text>
            <TextInput
              style={styles.input}
              placeholder="100"
              value={points}
              onChangeText={setPoints}
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Archivos Adjuntos</Text>
          <TouchableOpacity style={styles.fileButton}>
            <Feather name="paperclip" size={20} style={styles.fileIconStyle} />
            <Text style={styles.fileText}>Subir archivo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[
              styles.createButton,
              (!title || !selectedCourse || !dueDate) && styles.disabledButton
            ]}
            onPress={handleCreate}
            disabled={!title || !selectedCourse || !dueDate}
          >
            <Text style={styles.createButtonText}>Publicar Tarea</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={showCourseModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Seleccionar Curso</Text>
            {mockCourses.map((course) => (
              <TouchableOpacity
                key={course.id}
                style={styles.courseOption}
                onPress={() => {
                  setSelectedCourse(course);
                  setShowCourseModal(false);
                }}
              >
                <Text style={styles.courseOptionText}>{course.name}</Text>
                <Text style={styles.courseCodeText}>{course.code}</Text>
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
            <Text style={styles.successTitle}>Tarea Publicada</Text>
            <Text style={styles.successText}>
              La tarea "{title}" ha sido publicada exitosamente
            </Text>
            <TouchableOpacity
              style={styles.successButton}
              onPress={() => setShowSuccess(false)}
            >
              <Text style={styles.successButtonText}>Aceptar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};