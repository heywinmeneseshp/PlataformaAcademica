import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';

const paymentDetails = {
  id: 'PAY-2026-001',
  description: 'Matrícula Semestre 2026-1',
  amount: 2500000,
  status: 'completed',
  date: '15 Ene 2026',
  method: 'Tarjeta de Crédito',
  cardLast4: '1234',
  authorization: 'AUTH-789012',
  student: 'Juan Pérez',
  document: '1094579343',
};

const paymentBreakdown = [
  { concept: 'Matrícula Académica', amount: 2300000 },
  { concept: 'Seguro Estudiantil', amount: 150000 },
  { concept: 'Derechos de Grado', amount: 50000 },
];

export const DetallePago = ({ navigation }) => {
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
    statusCard: {
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.xl,
      marginBottom: spacing.lg,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    statusIconStyle: {
      color: colors.success,
      marginBottom: spacing.md,
    },
    statusTitle: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.success,
      marginBottom: spacing.xs,
    },
    statusSubtitle: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
    },
    infoCard: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.lg,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.background,
    },
    infoLabel: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
    },
    infoValue: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    breakdownCard: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.lg,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    sectionTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.md,
    },
    breakdownRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.background,
    },
    breakdownLabel: {
      fontSize: typography.sizes.md,
      color: colors.text.primary,
    },
    breakdownAmount: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingTop: spacing.md,
      marginTop: spacing.sm,
      borderTopWidth: 2,
      borderTopColor: colors.primary[600],
    },
    totalLabel: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    totalAmount: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.primary[600],
    },
    downloadButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      gap: spacing.sm,
      marginBottom: spacing.md,
      borderWidth: 1,
      borderColor: colors.primary[600],
    },
    downloadIconStyle: {
      color: colors.primary[600],
    },
    downloadText: {
      color: colors.primary[600],
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
    },
    supportButton: {
      alignItems: 'center',
      paddingVertical: spacing.md,
    },
    supportText: {
      color: colors.text.secondary,
      fontSize: typography.sizes.sm,
    },
  }));
  const total = paymentBreakdown.reduce((sum, item) => sum + item.amount, 0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Detalle del Pago</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.statusCard}>
          <Feather name="check-circle" size={48} style={styles.statusIconStyle} />
          <Text style={styles.statusTitle}>Pago Completado</Text>
          <Text style={styles.statusSubtitle}>#{paymentDetails.id}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Estudiante</Text>
            <Text style={styles.infoValue}>{paymentDetails.student}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Documento</Text>
            <Text style={styles.infoValue}>CC {paymentDetails.document}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Fecha</Text>
            <Text style={styles.infoValue}>{paymentDetails.date}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Método</Text>
            <Text style={styles.infoValue}>{paymentDetails.method}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Tarjeta</Text>
            <Text style={styles.infoValue}>**** {paymentDetails.cardLast4}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Autorización</Text>
            <Text style={styles.infoValue}>{paymentDetails.authorization}</Text>
          </View>
        </View>

        <View style={styles.breakdownCard}>
          <Text style={styles.sectionTitle}>Desglose</Text>
          {paymentBreakdown.map((item, index) => (
            <View key={index} style={styles.breakdownRow}>
              <Text style={styles.breakdownLabel}>{item.concept}</Text>
              <Text style={styles.breakdownAmount}>${item.amount.toLocaleString()}</Text>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>${total.toLocaleString()}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.downloadButton}>
          <Feather name="download" size={20} style={styles.downloadIconStyle} />
          <Text style={styles.downloadText}>Descargar Comprobante</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.supportButton}>
          <Text style={styles.supportText}>¿Problemas con el pago? Contactar soporte</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};