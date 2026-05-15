import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockPendingPayments = [
  { id: 1, description: 'Matrícula Semestre 2026-1', amount: 2500000, student: 'Juan Pérez', document: '1094579343' },
  { id: 2, description: 'Seguro Estudiantil', amount: 150000, student: 'Juan Pérez', document: '1094579343' },
];

export const FlujoPago = ({ navigation }) => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('');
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
    stepsContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      padding: spacing.lg,
      backgroundColor: colors.card || colors.white,
    },
    stepWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    step: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
    },
    stepActive: {
      backgroundColor: colors.primary[600],
    },
    stepText: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
      fontWeight: typography.weights.bold,
    },
    stepTextActive: {
      color: colors.white,
    },
    stepLine: {
      width: 40,
      height: 2,
      backgroundColor: colors.background,
    },
    stepLineActive: {
      backgroundColor: colors.primary[600],
    },
    content: {
      flex: 1,
      padding: spacing.lg,
    },
    sectionTitle: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.md,
    },
    paymentCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.md,
      borderWidth: 2,
      borderColor: 'transparent',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    paymentCardSelected: {
      borderColor: colors.primary[600],
    },
    paymentInfo: {
      flex: 1,
    },
    paymentDesc: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    paymentStudent: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: 2,
    },
    paymentAmount: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.primary[600],
    },
    nextButton: {
      backgroundColor: colors.primary[600],
      borderRadius: borderRadius.sm,
      paddingVertical: spacing.md,
      alignItems: 'center',
      marginTop: spacing.md,
    },
    disabledButton: {
      backgroundColor: colors.text.secondary,
    },
    nextButtonText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    methodCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.md,
      borderWidth: 2,
      borderColor: 'transparent',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    methodCardSelected: {
      borderColor: colors.primary[600],
    },
    methodIcon: {
      marginRight: spacing.md,
    },
    methodIconDefault: {
      color: colors.text.secondary,
    },
    methodText: {
      flex: 1,
      fontSize: typography.sizes.md,
      color: colors.text.primary,
    },
    checkIcon: {
      color: colors.primary[600],
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
    },
    confirmCard: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.lg,
    },
    confirmLabel: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: spacing.sm,
    },
    confirmValue: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderTopWidth: 2,
      borderTopColor: colors.primary[600],
      paddingTop: spacing.md,
      marginTop: spacing.md,
    },
    totalLabel: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    totalAmount: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.primary[600],
    },
    payButton: {
      backgroundColor: colors.success,
      borderRadius: borderRadius.sm,
      paddingVertical: spacing.md,
      alignItems: 'center',
    },
    payButtonText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    successContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: spacing.xl,
    },
    successIconStyle: {
      color: colors.success,
      marginBottom: spacing.lg,
    },
    successTitle: {
      fontSize: typography.sizes.xxl,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.sm,
    },
    successText: {
      fontSize: typography.sizes.md,
      color: colors.text.secondary,
      textAlign: 'center',
      marginBottom: spacing.xl,
    },
    successButton: {
      backgroundColor: colors.primary[600],
      borderRadius: borderRadius.sm,
      paddingHorizontal: spacing.xl * 2,
      paddingVertical: spacing.md,
    },
    successButtonText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
  }));

  const totalAmount = selectedPayment 
    ? mockPendingPayments.reduce((sum, p) => sum + p.amount, 0)
    : 0;

  const handlePayment = () => {
    setStep(4);
  };

  if (step === 4) {
    return (
      <View style={styles.container}>
        <View style={styles.successContainer}>
          <Feather name="check-circle" size={80} style={styles.successIconStyle} />
          <Text style={styles.successTitle}>¡Pago Exitoso!</Text>
          <Text style={styles.successText}>
            Tu pago por ${totalAmount.toLocaleString()} ha sido procesado
          </Text>
          <TouchableOpacity 
            style={styles.successButton}
            onPress={() => navigation.replace('Login')}
          >
            <Text style={styles.successButtonText}>Finalizar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : navigation.goBack()}>
          <Text style={styles.backButton}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Realizar Pago</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.stepsContainer}>
        {[1, 2, 3].map((s) => (
          <View key={s} style={styles.stepWrapper}>
            <View style={[styles.step, s <= step && styles.stepActive]}>
              <Text style={[styles.stepText, s <= step && styles.stepTextActive]}>{s}</Text>
            </View>
            {s < 3 && <View style={[styles.stepLine, s < step && styles.stepLineActive]} />}
          </View>
        ))}
      </View>

      <ScrollView style={styles.content}>
        {step === 1 && (
          <View>
            <Text style={styles.sectionTitle}>Seleccionar Pagos</Text>
            {mockPendingPayments.map((payment) => (
              <TouchableOpacity
                key={payment.id}
                style={[styles.paymentCard, selectedPayment?.id === payment.id && styles.paymentCardSelected]}
                onPress={() => setSelectedPayment(payment)}
              >
                <View style={styles.paymentInfo}>
                  <Text style={styles.paymentDesc}>{payment.description}</Text>
                  <Text style={styles.paymentStudent}>{payment.student}</Text>
                </View>
                <Text style={styles.paymentAmount}>${payment.amount.toLocaleString()}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity 
              style={[styles.nextButton, !selectedPayment && styles.disabledButton]}
              onPress={() => selectedPayment && setStep(2)}
            >
              <Text style={styles.nextButtonText}>Continuar</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 2 && (
          <View>
            <Text style={styles.sectionTitle}>Método de Pago</Text>
            {['Tarjeta de Crédito', 'Tarjeta de Débito', 'Transferencia', 'PSE'].map((method) => (
              <TouchableOpacity
                key={method}
                style={[styles.methodCard, paymentMethod === method && styles.methodCardSelected]}
                onPress={() => setPaymentMethod(method)}
              >
                <View style={styles.methodIcon}>
                  {method.includes('Crédito') ? (
                    <Feather name="credit-card" size={24} style={styles.methodIconDefault} />
                  ) : method.includes('Débito') ? (
                    <Feather name="credit-card" size={24} style={styles.methodIconDefault} />
                  ) : method === 'PSE' ? (
                    <Feather name="building" size={24} style={styles.methodIconDefault} />
                  ) : (
                    <Feather name="refresh-cw" size={24} style={styles.methodIconDefault} />
                  )}
                </View>
                <Text style={styles.methodText}>{method}</Text>
                {paymentMethod === method && <Text style={styles.checkIcon}>✓</Text>}
              </TouchableOpacity>
            ))}
            <TouchableOpacity 
              style={[styles.nextButton, !paymentMethod && styles.disabledButton]}
              onPress={() => paymentMethod && setStep(3)}
            >
              <Text style={styles.nextButtonText}>Continuar</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 3 && (
          <View>
            <Text style={styles.sectionTitle}>Confirmar Pago</Text>
            <View style={styles.confirmCard}>
              <Text style={styles.confirmLabel}>Estudiante</Text>
              <Text style={styles.confirmValue}>{selectedPayment?.student}</Text>
              <Text style={styles.confirmLabel}>Documento</Text>
              <Text style={styles.confirmValue}>CC {selectedPayment?.document}</Text>
              <Text style={styles.confirmLabel}>Método</Text>
              <Text style={styles.confirmValue}>{paymentMethod}</Text>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total a pagar</Text>
                <Text style={styles.totalAmount}>${totalAmount.toLocaleString()}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
              <Text style={styles.payButtonText}>Pagar ${totalAmount.toLocaleString()}</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
};