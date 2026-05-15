import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, FlatList } from 'react-native';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Feather } from '@expo/vector-icons';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockEnrollment = {
  id: 'MAT-2026-001',
  student: 'Juan Pérez',
  document: '1094579343',
  program: 'Ingeniería de Sistemas',
  period: '2026-1',
  status: 'active',
  date: '15 Ene 2026',
  modality: 'Presencial',
  schedule: 'Diurno',
};

const mockCourses = [
  { id: 1, code: 'MAT-101', name: 'Matemáticas I', credits: 4, professor: 'Dr. García', schedule: 'Lun/Mié 8:00-10:00', room: '101' },
  { id: 2, code: 'FIS-201', name: 'Física I', credits: 4, professor: 'Dra. López', schedule: 'Mar/Jue 10:00-12:00', room: 'Lab 2' },
  { id: 3, code: 'PRO-301', name: 'Programación I', credits: 3, professor: 'Ing. Martínez', schedule: 'Vie 14:00-16:00', room: 'Lab 1' },
  { id: 4, code: 'ING-101', name: 'Inglés I', credits: 2, professor: 'Prof. Smith', schedule: 'Mié/Vie 8:00-10:00', room: '205' },
];

const mockPayments = [
  { id: 1, description: 'Matrícula Semestre', amount: 2500000, status: 'paid', date: '15 Ene 2026' },
  { id: 2, description: 'Seguro Estudiantil', amount: 150000, status: 'paid', date: '15 Ene 2026' },
  { id: 3, description: 'Certificado', amount: 50000, status: 'paid', date: '20 Ene 2026' },
];

export const DetalleMatricula = ({ navigation }) => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const styles = useThemedStyles(({ colors, isDarkMode }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
    },
    headerCard: {
      marginBottom: spacing.lg,
      backgroundColor: colors.primary[600],
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: spacing.md,
    },
    enrollmentId: {
      fontSize: typography.sizes.sm,
      color: colors.white,
      opacity: 0.8,
    },
    studentName: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.white,
    },
    studentDoc: {
      fontSize: typography.sizes.sm,
      color: colors.white,
      opacity: 0.8,
    },
    statusBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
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
      fontWeight: typography.weights.semibold,
    },
    activeText: {
      color: colors.badge.success.text,
    },
    inactiveText: {
      color: colors.badge.error.text,
    },
    infoGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
    },
    infoItem: {
      width: '45%',
    },
    infoLabel: {
      fontSize: typography.sizes.xs,
      color: colors.white,
      opacity: 0.8,
    },
    infoValue: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.medium,
      color: colors.white,
    },
    section: {
      marginBottom: spacing.lg,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    sectionTitle: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    creditsBadge: {
      backgroundColor: colors.primary[600],
      color: colors.white,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
    },
    totalValue: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.success,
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
      marginBottom: spacing.sm,
    },
    courseIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: spacing.md,
    },
    courseIconStyle: {
      color: colors.text.secondary,
    },
    courseInfo: {
      flex: 1,
    },
    courseCode: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
      color: colors.primary[600],
    },
    courseName: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    creditsTag: {
      backgroundColor: colors.background,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
    },
    creditsText: {
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.semibold,
      color: colors.text.secondary,
    },
    courseDetails: {
      borderTopWidth: 1,
      borderTopColor: colors.background,
      paddingTop: spacing.sm,
      gap: spacing.xs,
    },
    courseDetailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    courseDetailIcon: {
      color: colors.text.secondary,
    },
    courseDetail: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    paymentRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.sm,
    },
    paymentInfo: {
      flex: 1,
    },
    paymentDesc: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    paymentDate: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    paymentRight: {
      alignItems: 'flex-end',
      gap: spacing.xs,
    },
    paymentAmount: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    paidBadge: {
      backgroundColor: colors.badge.success.bg,
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: colors.badge.success.border,
    },
    paidText: {
      fontSize: typography.sizes.xs,
      color: colors.badge.success.text,
      fontWeight: typography.weights.medium,
    },
    downloadButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.md,
      gap: spacing.sm,
    },
    downloadIcon: {
      color: colors.primary[600],
    },
    downloadText: {
      color: colors.primary[600],
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
    },
    withdrawButton: {
      paddingVertical: spacing.md,
      alignItems: 'center',
      marginBottom: spacing.lg,
    },
    withdrawText: {
      color: colors.error,
      fontSize: typography.sizes.md,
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
      marginBottom: spacing.lg,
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
    cancelText: {
      color: colors.text.secondary,
      fontSize: typography.sizes.md,
    },
    confirmButton: {
      flex: 1,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.primary[600],
      alignItems: 'center',
    },
    confirmText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
  }));

  const totalCredits = mockCourses.reduce((sum, c) => sum + c.credits, 0);
  const totalPaid = mockPayments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <View style={styles.container}>
      <Header title="Detalle Matrícula" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.headerCard}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.enrollmentId}>#{mockEnrollment.id}</Text>
              <Text style={styles.studentName}>{mockEnrollment.student}</Text>
              <Text style={styles.studentDoc}>CC {mockEnrollment.document}</Text>
            </View>
            <View style={[
              styles.statusBadge,
              mockEnrollment.status === 'active' ? styles.activeBadge : styles.inactiveBadge
            ]}>
              <Text style={[
                styles.statusText,
                mockEnrollment.status === 'active' ? styles.activeText : styles.inactiveText
              ]}>
                {mockEnrollment.status === 'active' ? 'Activa' : 'Inactiva'}
              </Text>
            </View>
          </View>
          
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Programa</Text>
              <Text style={styles.infoValue}>{mockEnrollment.program}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Período</Text>
              <Text style={styles.infoValue}>{mockEnrollment.period}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Modalidad</Text>
              <Text style={styles.infoValue}>{mockEnrollment.modality}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Horario</Text>
              <Text style={styles.infoValue}>{mockEnrollment.schedule}</Text>
            </View>
          </View>
        </Card>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Cursos Matriculados</Text>
            <Text style={styles.creditsBadge}>{totalCredits} créditos</Text>
          </View>

          {mockCourses.map((course) => (
            <View key={course.id} style={styles.courseCard}>
              <View style={styles.courseHeader}>
                <View style={styles.courseIcon}>
                  <Feather name="book" size={20} style={styles.courseIconStyle} />
                </View>
                <View style={styles.courseInfo}>
                  <Text style={styles.courseCode}>{course.code}</Text>
                  <Text style={styles.courseName}>{course.name}</Text>
                </View>
                <View style={styles.creditsTag}>
                  <Text style={styles.creditsText}>{course.credits}cr</Text>
                </View>
              </View>
              <View style={styles.courseDetails}>
                <View style={styles.courseDetailRow}>
                  <Feather name="calendar" size={14} style={styles.courseDetailIcon} />
                  <Text style={styles.courseDetail}> {course.schedule}</Text>
                </View>
                <View style={styles.courseDetailRow}>
                  <Feather name="map-pin" size={14} style={styles.courseDetailIcon} />
                  <Text style={styles.courseDetail}> {course.room}</Text>
                </View>
                <View style={styles.courseDetailRow}>
                  <Feather name="user" size={14} style={styles.courseDetailIcon} />
                  <Text style={styles.courseDetail}> {course.professor}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Historial de Pagos</Text>
            <Text style={styles.totalValue}>${totalPaid.toLocaleString()}</Text>
          </View>

          {mockPayments.map((payment) => (
            <View key={payment.id} style={styles.paymentRow}>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentDesc}>{payment.description}</Text>
                <Text style={styles.paymentDate}>{payment.date}</Text>
              </View>
              <View style={styles.paymentRight}>
                <Text style={styles.paymentAmount}>${payment.amount.toLocaleString()}</Text>
                <View style={styles.paidBadge}>
                  <Text style={styles.paidText}>Pagado</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity 
          style={styles.downloadButton}
          onPress={() => setShowPaymentModal(true)}
        >
          <Feather name="download" size={20} style={styles.downloadIcon} />
          <Text style={styles.downloadText}>Descargar Comprobante</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.withdrawButton}>
          <Text style={styles.withdrawText}>Retirar del Curso</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showPaymentModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Descargar Comprobante</Text>
            <Text style={styles.modalText}>
              ¿Deseas descargar el comprobante de matrícula?
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowPaymentModal(false)}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmButton}>
                <Text style={styles.confirmText}>Descargar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
