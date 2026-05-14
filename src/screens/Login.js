import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Animated, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { spacing, typography } from '../src/theme';
import { useTheme } from '../theme/ThemeContext';
import { useThemedStyles } from '../hooks/useThemedStyles';

export const Login = ({ navigation }) => {
  const { colors, institutionName, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('estudiante');

  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
    headerSection: { alignItems: 'center', marginBottom: spacing.xl },
    logoCircle: {
      width: 72,
      height: 72,
      borderRadius: 36,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    appName: { fontSize: typography.sizes.xxl, fontWeight: typography.weights.bold, marginBottom: spacing.xs },
    tagline: { fontSize: typography.sizes.md },
    card: {
      borderRadius: 16,
      padding: spacing.lg,
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
    },
    selector: {
      flexDirection: 'row',
      borderRadius: 10,
      padding: 3,
      marginBottom: spacing.lg,
    },
    option: {
      flex: 1,
      paddingVertical: spacing.sm,
      borderRadius: 8,
      alignItems: 'center',
    },
    optionText: { fontSize: typography.sizes.sm, fontWeight: typography.weights.medium },
    inputGroup: { marginBottom: spacing.md },
    input: {
      borderRadius: 10,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      fontSize: typography.sizes.md,
    },
    forgot: { alignSelf: 'flex-end', marginBottom: spacing.lg },
    forgotText: { fontSize: typography.sizes.sm },
    loginButton: {
      flexDirection: 'row',
      borderRadius: 10,
      paddingVertical: spacing.md,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      marginBottom: spacing.md,
    },
    loginButtonText: { color: '#FFFFFF', fontSize: typography.sizes.md, fontWeight: typography.weights.semibold },
    register: { alignItems: 'center' },
    registerText: { fontSize: typography.sizes.sm },
  }));

  React.useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const handleLogin = () => {
    const route = userType === 'estudiante' ? 'StudentTabs' : userType === 'profesor' ? 'ProfesorTabs' : 'AdminTabs';
    navigation.replace(route);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: isDarkMode ? '#111827' : '#F3F4F6' }]}
    >
      <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: spacing.lg + insets.bottom }]} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.headerSection, { opacity: fadeAnim }]}>
          <View style={[styles.logoCircle, { backgroundColor: colors.primary[600] }]}>
            <Feather name="book-open" size={36} color="#FFFFFF" />
          </View>
          <Text style={[styles.appName, { color: colors.text.primary }]}>{institutionName}</Text>
          <Text style={[styles.tagline, { color: colors.text.secondary }]}>Inicia sesión para continuar</Text>
        </Animated.View>

        <Animated.View style={[styles.card, { backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF', opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
          <View style={[styles.selector, { backgroundColor: isDarkMode ? '#111827' : '#F3F4F6' }]}>
            {['estudiante', 'profesor', 'admin'].map((type) => (
              <TouchableOpacity
                key={type}
                style={[styles.option, userType === type && { backgroundColor: colors.primary[600] }]}
                onPress={() => setUserType(type)}
              >
                <Text style={[styles.optionText, { color: userType === type ? '#FFFFFF' : colors.text.secondary }]}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inputGroup}>
            <TextInput
              style={[styles.input, { backgroundColor: isDarkMode ? '#111827' : '#F3F4F6', color: colors.text.primary }]}
              placeholder="Correo electrónico"
              placeholderTextColor={colors.text.secondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <TextInput
              style={[styles.input, { backgroundColor: isDarkMode ? '#111827' : '#F3F4F6', color: colors.text.primary }]}
              placeholder="Contraseña"
              placeholderTextColor={colors.text.secondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={styles.forgot}>
            <Text style={[styles.forgotText, { color: colors.primary[600] }]}>¿Olvidaste tu contraseña?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.loginButton, { backgroundColor: colors.primary[600] }]} onPress={handleLogin}>
            <Feather name="log-in" size={18} color="#FFFFFF" />
            <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.register}>
            <Text style={[styles.registerText, { color: colors.text.secondary }]}>
              ¿No tienes cuenta?{' '}
              <Text style={{ color: colors.primary[600], fontWeight: typography.weights.semibold }}>Regístrate</Text>
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

