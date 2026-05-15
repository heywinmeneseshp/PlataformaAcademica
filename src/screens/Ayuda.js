import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, TextInput } from 'react-native';
import { spacing, typography, borderRadius } from '../theme';
import { Feather } from '@expo/vector-icons';
import { useThemedStyles } from '../hooks/useThemedStyles';

const helpTopics = [
  { id: 1, title: 'Cómo iniciar sesión', icon: 'lock', category: 'General' },
  { id: 2, title: 'Restablecer contraseña', icon: 'key', category: 'General' },
  { id: 3, title: 'Ver mis calificaciones', icon: 'bar-chart-2', category: 'Académico' },
  { id: 4, title: 'Entregar una tarea', icon: 'edit-3', category: 'Académico' },
  { id: 5, title: 'Consultar horario', icon: 'calendar', category: 'Académico' },
  { id: 6, title: 'Métodos de pago', icon: 'credit-card', category: 'Pagos' },
  { id: 7, title: 'Ver historial de pagos', icon: 'clipboard', category: 'Pagos' },
  { id: 8, title: 'Contactar a soporte', icon: 'phone', category: 'Soporte' },
  { id: 9, title: 'Reportar un problema', icon: 'alert-triangle', category: 'Soporte' },
];

const categorizedTopics = helpTopics.reduce((acc, topic) => {
  if (!acc[topic.category]) acc[topic.category] = [];
  acc[topic.category].push(topic);
  return acc;
}, {});

export const Ayuda = ({ navigation }) => {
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
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.sm,
      paddingHorizontal: spacing.md,
      marginBottom: spacing.lg,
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
      marginRight: spacing.sm,
      color: colors.text.secondary,
    },
    section: {
      marginBottom: spacing.lg,
    },
    categoryTitle: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.md,
    },
    topicCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.sm,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    topicIcon: {
      marginRight: spacing.md,
      color: colors.text.secondary,
    },
    topicTitle: {
      flex: 1,
      fontSize: typography.sizes.md,
      color: colors.text.primary,
    },
    topicArrow: {
      fontSize: 18,
      color: colors.text.secondary,
    },
    contactCard: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      alignItems: 'center',
      marginBottom: spacing.lg,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    contactTitle: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.sm,
    },
    contactText: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      textAlign: 'center',
      marginBottom: spacing.md,
    },
    contactButton: {
      backgroundColor: colors.primary[600],
      borderRadius: borderRadius.sm,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
    },
    contactButtonText: {
      color: colors.white,
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    faqSection: {
      marginBottom: spacing.xl,
    },
    faqTitle: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
      marginBottom: spacing.md,
    },
    faqItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.sm,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    faqQuestion: {
      flex: 1,
      fontSize: typography.sizes.md,
      color: colors.text.primary,
    },
    faqArrow: {
      fontSize: 20,
      color: colors.text.secondary,
    },
  }));
  const categories = Object.keys(categorizedTopics);

  const handleContact = () => {
    Linking.openURL('mailto:soporte@universidad.edu?subject=Ayuda%20App%20Académica');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Ayuda y Soporte</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.searchContainer}>
          <Feather name="search" size={18} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar ayuda..."
            placeholderTextColor={styles.searchIcon.color}
          />
        </View>

        {categories.map((category) => (
          <View key={category} style={styles.section}>
            <Text style={styles.categoryTitle}>{category}</Text>
            {categorizedTopics[category].map((topic) => (
              <TouchableOpacity key={topic.id} style={styles.topicCard}>
                <Feather name={topic.icon} size={20} style={styles.topicIcon} />
                <Text style={styles.topicTitle}>{topic.title}</Text>
                <Text style={styles.topicArrow}>→</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}

        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>¿No encuentras lo que buscas?</Text>
          <Text style={styles.contactText}>
            Nuestro equipo de soporte está disponible de Lunes a Viernes de 8:00 AM a 5:00 PM
          </Text>
          <TouchableOpacity style={styles.contactButton} onPress={handleContact}>
            <Text style={styles.contactButtonText}>Contactar Soporte</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.faqSection}>
          <Text style={styles.faqTitle}>Preguntas Frecuentes</Text>
          <TouchableOpacity style={styles.faqItem}>
            <Text style={styles.faqQuestion}>¿Cómo cambio mi contraseña?</Text>
            <Text style={styles.faqArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.faqItem}>
            <Text style={styles.faqQuestion}>¿Dónde veo mis notas?</Text>
            <Text style={styles.faqArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.faqItem}>
            <Text style={styles.faqQuestion}>¿Cómo entrego una tarea?</Text>
            <Text style={styles.faqArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.faqItem}>
            <Text style={styles.faqQuestion}>¿Problemas con un pago?</Text>
            <Text style={styles.faqArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};
