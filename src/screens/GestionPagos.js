import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { Feather } from '@expo/vector-icons';

const mockPayments = [
  { id: 1, description: 'Matrícula Semestre 2026-1', amount: 2500000, status: 'pending', date: '15 Feb 2026' },
  { id: 2, description: 'Seguro Estudiantil', amount: 150000, status: 'paid', date: '10 Feb 2026' },
  { id: 3, description: 'Certificado de Notas', amount: 50000, status: 'paid', date: '05 Feb 2026' },
  { id: 4, description: 'Carné Universitario', amount: 30000, status: 'paid', date: '01 Feb 2026' },
];

export const GestionPagos = ({ navigation }) => {
  const styles = useThemedStyles(({ colors, isDarkMode }) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
    },
    summaryCard: {
      marginBottom: spacing.lg,
      backgroundColor: colors.primary[600],
    },
    summaryTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.white,
      marginBottom: spacing.md,
      opacity: 0.9,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    summaryItem: {
      alignItems: 'center',
    },
    summaryLabel: {
      fontSize: typography.sizes.sm,
      color: colors.white,
      opacity: 0.8,
    },
    summaryValue: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.white,
      marginTop: spacing.xs,
    },
    paidValue: {
      color: '#A7F3D0',
    },
    pendingValue: {
      color: '#FECACA',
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
    viewAll: {
      color: colors.primary[600],
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.medium,
    },
    paymentsList: {
      gap: spacing.md,
      marginBottom: spacing.lg,
    },
    paymentCard: {
      flexDirection: 'row',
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
    paymentInfo: {
      flex: 1,
    },
    paymentDescription: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    paymentDate: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: spacing.xs,
    },
    paymentRight: {
      alignItems: 'flex-end',
      gap: spacing.xs,
    },
    paymentAmount: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    statusBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: 4,
      borderWidth: 1,
    },
    paidBadge: {
      backgroundColor: colors.badge.success.bg,
      borderColor: colors.badge.success.border,
    },
    pendingBadge: {
      backgroundColor: colors.badge.error.bg,
      borderColor: colors.badge.error.border,
    },
    statusText: {
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.medium,
    },
    paidText: {
      color: colors.badge.success.text,
    },
    pendingText: {
      color: colors.badge.error.text,
    },
    payButton: {
      backgroundColor: colors.primary[600],
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
      marginTop: spacing.xs,
    },
    payButtonText: {
      color: colors.white,
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.semibold,
    },
    downloadButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      gap: spacing.sm,
      borderWidth: 1,
      borderColor: colors.primary[600],
      borderStyle: 'dashed',
    },
    downloadIcon: {
      fontSize: 20,
      color: colors.primary[600],
    },
    downloadText: {
      fontSize: typography.sizes.md,
      color: colors.primary[600],
      fontWeight: typography.weights.medium,
    },
  }));

  const totalPending = mockPayments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalPaid = mockPayments
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <View style={styles.container}>
      <Header title="Pagos y Matrículas" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Resumen Financiero</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Pagado</Text>
              <Text style={[styles.summaryValue, styles.paidValue]}>
                ${totalPaid.toLocaleString()}
              </Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Pendiente</Text>
              <Text style={[styles.summaryValue, styles.pendingValue]}>
                ${totalPending.toLocaleString()}
              </Text>
            </View>
          </View>
        </Card>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Historial de Pagos</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.paymentsList}>
          {mockPayments.map((payment) => (
            <View key={payment.id} style={styles.paymentCard}>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentDescription}>{payment.description}</Text>
                <Text style={styles.paymentDate}>{payment.date}</Text>
              </View>
              <View style={styles.paymentRight}>
                <Text style={styles.paymentAmount}>
                  ${payment.amount.toLocaleString()}
                </Text>
                <View style={[
                  styles.statusBadge,
                  payment.status === 'paid' ? styles.paidBadge : styles.pendingBadge
                ]}>
                  <Text style={[
                    styles.statusText,
                    payment.status === 'paid' ? styles.paidText : styles.pendingText
                  ]}>
                    {payment.status === 'paid' ? 'Pagado' : 'Pendiente'}
                  </Text>
                </View>
                {payment.status === 'pending' && (
                  <TouchableOpacity style={styles.payButton}>
                    <Text style={styles.payButtonText}>Pagar</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.downloadButton}>
          <Feather name="download" size={20} style={styles.downloadIcon} />
          <Text style={styles.downloadText}>Descargar Comprobantes</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};
