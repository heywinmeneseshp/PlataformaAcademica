import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { spacing, typography } from '../src/theme';
import { useTheme } from '../theme/ThemeContext';
import { useThemedStyles } from '../hooks/useThemedStyles';

const { width } = Dimensions.get('window');

const slidesData = [
  {
    title: 'Bienvenido a {name}',
    subtitle: 'Accede a tus cursos, tareas, calificaciones y más desde un solo lugar.',
    icon: 'book-open',
  },
  {
    title: 'Organiza tu Aprendizaje',
    subtitle: 'Consulta tus tareas, revisa fechas de entrega y no pierdas ningún plazo.',
    icon: 'calendar',
  },
  {
    title: 'Comunícate con tu Escuela',
    subtitle: 'Recibe notificaciones de tus profesores y mantente conectado.',
    icon: 'message-square',
  },
];

export const Onboarding = ({ navigation }) => {
  const { colors, institutionName } = useTheme();
  const slides = slidesData.map(s => ({
    ...s,
    title: s.title.replace('{name}', institutionName),
  }));
  const [currentSlide, setCurrentSlide] = useState(0);

  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: spacing.lg,
    },
    skipButton: {
      alignSelf: 'flex-end',
      paddingTop: spacing.xl,
      paddingVertical: spacing.sm,
    },
    skipText: {
      fontSize: typography.sizes.md,
    },
    content: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    iconCircle: {
      width: 88,
      height: 88,
      borderRadius: 44,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: spacing.lg,
    },
    title: {
      fontSize: typography.sizes.xxl,
      fontWeight: typography.weights.bold,
      textAlign: 'center',
      marginBottom: spacing.md,
    },
    subtitle: {
      fontSize: typography.sizes.md,
      textAlign: 'center',
      paddingHorizontal: spacing.lg,
    },
    pagination: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: spacing.sm,
      marginBottom: spacing.xl,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    activeDot: {
      width: 24,
    },
    footer: {
      paddingBottom: spacing.xl + 20,
    },
    nextButton: {
      borderRadius: 12,
      paddingVertical: spacing.md,
      alignItems: 'center',
    },
    nextText: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
  }));

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigation.replace('Login');
    }
  };

  const skip = () => {
    navigation.replace('Login');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TouchableOpacity style={styles.skipButton} onPress={skip}>
        <Text style={[styles.skipText, { color: colors.text.secondary }]}>Omitir</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: colors.primary[600] }]}>
          <Feather name={slides[currentSlide].icon} size={36} color="#FFFFFF" />
        </View>
        <Text style={[styles.title, { color: colors.text.primary }]}>{slides[currentSlide].title}</Text>
        <Text style={[styles.subtitle, { color: colors.text.secondary }]}>{slides[currentSlide].subtitle}</Text>
      </View>

      <View style={styles.pagination}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              { backgroundColor: currentSlide === index ? colors.primary[600] : colors.border },
              currentSlide === index && styles.activeDot,
            ]}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={[styles.nextButton, { backgroundColor: colors.primary[600] }]} onPress={nextSlide}>
          <Text style={[styles.nextText, { color: '#FFFFFF' }]}>
            {currentSlide === slides.length - 1 ? 'Comenzar' : 'Siguiente'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

