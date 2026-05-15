import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList, Modal } from 'react-native';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { Feather } from '@expo/vector-icons';

const mockCourses = [
  { id: 1, name: 'Matemáticas I', code: 'MAT-101', credits: 4, students: 30, professor: 'Dr. García', status: 'active' },
  { id: 2, name: 'Física I', code: 'FIS-201', credits: 4, students: 25, professor: 'Dra. López', status: 'active' },
  { id: 3, name: 'Programación I', code: 'PRO-301', credits: 3, students: 28, professor: 'Ing. Martínez', status: 'active' },
  { id: 4, name: 'Química', code: 'QUI-101', credits: 3, students: 0, professor: 'Por asignar', status: 'inactive' },
];

export const GestionCursos = ({ navigation }) => {
  const styles = useThemedStyles(({ colors, isDarkMode }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      margin: spacing.lg,
      marginBottom: spacing.md,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.sm,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    searchInput: {
      flex: 1,
      paddingVertical: spacing.md,
      fontSize: typography.sizes.md,
      color: colors.text.primary,
    },
    searchIcon: {
      fontSize: 18,
      color: colors.text.secondary,
    },
    statsBar: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.md,
      gap: spacing.md,
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    activeValue: {
      color: colors.success,
    },
    inactiveValue: {
      color: colors.error,
    },
    statLabel: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    addButton: {
      marginLeft: 'auto',
      backgroundColor: colors.primary[600],
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
    },
    addButtonText: {
      color: colors.white,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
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
      fontSize: 22,
      color: colors.text.secondary,
    },
    courseInfo: {
      flex: 1,
    },
    courseName: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    courseCode: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: 2,
    },
    statusBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: 4,
      borderWidth: 1,
    },
    activeBadge: {
      backgroundColor: colors.badge.success.bg,
      borderColor: colors.badge.success.border,
    },
    inactiveBadge: {
      backgroundColor: colors.badge.error.bg,
      borderColor: colors.badge.error.border,
    },
    statusText: {
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.medium,
    },
    activeText: {
      color: colors.badge.success.text,
    },
    inactiveText: {
      color: colors.badge.error.text,
    },
    courseDetails: {
      flexDirection: 'row',
      paddingVertical: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.background,
      gap: spacing.md,
    },
    detailItem: {
      flex: 1,
    },
    detailLabel: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    detailValue: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    courseActions: {
      flexDirection: 'row',
      gap: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.background,
      paddingTop: spacing.sm,
      marginTop: spacing.sm,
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
    },
    modalSubtitle: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
      marginBottom: spacing.lg,
    },
    modalDetails: {
      backgroundColor: colors.background,
      borderRadius: borderRadius.sm,
      padding: spacing.md,
      marginBottom: spacing.lg,
    },
    modalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    modalLabel: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
    },
    modalValue: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    modalActions: {
      gap: spacing.sm,
    },
    modalButton: {
      backgroundColor: colors.primary[600],
      borderRadius: borderRadius.sm,
      paddingVertical: spacing.md,
      alignItems: 'center',
    },
    modalButtonText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    closeModalButton: {
      paddingVertical: spacing.md,
      alignItems: 'center',
    },
    closeModalText: {
      color: colors.text.secondary,
      fontSize: typography.sizes.md,
    },
  }));
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const filteredCourses = mockCourses.filter(course => 
    course.name.toLowerCase().includes(search.toLowerCase()) ||
    course.code.toLowerCase().includes(search.toLowerCase())
  );

  const activeCount = mockCourses.filter(c => c.status === 'active').length;
  const inactiveCount = mockCourses.filter(c => c.status === 'inactive').length;

  const handleViewCourse = (course) => {
    setSelectedCourse(course);
    setShowModal(true);
  };

  return (
    <View style={styles.container}>
      <Header title="Gestión de Cursos" />
      
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar curso..."
          placeholderTextColor={styles.searchIcon.color}
          value={search}
          onChangeText={setSearch}
        />
        <Feather name="search" size={18} style={styles.searchIcon} />
      </View>

      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mockCourses.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, styles.activeValue]}>{activeCount}</Text>
          <Text style={styles.statLabel}>Activos</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, styles.inactiveValue]}>{inactiveCount}</Text>
          <Text style={styles.statLabel}>Inactivos</Text>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Nuevo Curso</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.courseCard}
            onPress={() => handleViewCourse(item)}
          >
            <View style={styles.courseHeader}>
              <View style={styles.courseIcon}>
                <Feather name="book-open" size={22} style={styles.courseIconText} />
              </View>
              <View style={styles.courseInfo}>
                <Text style={styles.courseName}>{item.name}</Text>
                <Text style={styles.courseCode}>{item.code}</Text>
              </View>
              <View style={[
                styles.statusBadge,
                item.status === 'active' ? styles.activeBadge : styles.inactiveBadge
              ]}>
                <Text style={[
                  styles.statusText,
                  item.status === 'active' ? styles.activeText : styles.inactiveText
                ]}>
                  {item.status === 'active' ? 'Activo' : 'Inactivo'}
                </Text>
              </View>
            </View>
            
            <View style={styles.courseDetails}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Créditos</Text>
                <Text style={styles.detailValue}>{item.credits}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Estudiantes</Text>
                <Text style={styles.detailValue}>{item.students}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Profesor</Text>
                <Text style={styles.detailValue}>{item.professor}</Text>
              </View>
            </View>

            <View style={styles.courseActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionText}>Horario</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />

      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{selectedCourse?.name}</Text>
            <Text style={styles.modalSubtitle}>{selectedCourse?.code}</Text>
            
            <View style={styles.modalDetails}>
              <View style={styles.modalRow}>
                <Text style={styles.modalLabel}>Créditos:</Text>
                <Text style={styles.modalValue}>{selectedCourse?.credits}</Text>
              </View>
              <View style={styles.modalRow}>
                <Text style={styles.modalLabel}>Estudiantes:</Text>
                <Text style={styles.modalValue}>{selectedCourse?.students}</Text>
              </View>
              <View style={styles.modalRow}>
                <Text style={styles.modalLabel}>Profesor:</Text>
                <Text style={styles.modalValue}>{selectedCourse?.professor}</Text>
              </View>
              <View style={styles.modalRow}>
                <Text style={styles.modalLabel}>Estado:</Text>
                <Text style={styles.modalValue}>{selectedCourse?.status}</Text>
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalButton}>
                <Text style={styles.modalButtonText}>Editar Curso</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.closeModalButton}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.closeModalText}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
