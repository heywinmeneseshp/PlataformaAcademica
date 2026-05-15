import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, Picker } from 'react-native';
import { Header } from '../components/Header';
import { Feather } from '@expo/vector-icons';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';

export const CrearUsuario = ({ navigation }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    document: '',
    phone: '',
    role: 'estudiante',
    program: '',
    password: '',
  });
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
      justifyContent: 'center',
      alignItems: 'center',
      padding: spacing.lg,
    },
    modalContent: {
      backgroundColor: colors.card || colors.white,
      borderRadius: borderRadius.lg,
      padding: spacing.xl,
      alignItems: 'center',
      width: '100%',
    },
    modalIconStyle: {
      color: colors.success,
      marginBottom: spacing.md,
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
      textAlign: 'center',
      marginBottom: spacing.lg,
    },
    modalButton: {
      backgroundColor: colors.primary[600],
      borderRadius: borderRadius.sm,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
    },
    modalButtonText: {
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
        <Text style={styles.title}>Crear Usuario</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.label}>Nombre Completo *</Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre completo"
            value={form.name}
            onChangeText={(text) => setForm({...form, name: text})}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Correo Electrónico *</Text>
          <TextInput
            style={styles.input}
            placeholder="correo@universidad.edu"
            value={form.email}
            onChangeText={(text) => setForm({...form, email: text})}
            keyboardType="email-address"
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.section, styles.halfSection]}>
            <Text style={styles.label}>Documento *</Text>
            <TextInput
              style={styles.input}
              placeholder="1094579343"
              value={form.document}
              onChangeText={(text) => setForm({...form, document: text})}
              keyboardType="numeric"
            />
          </View>

          <View style={[styles.section, styles.halfSection]}>
            <Text style={styles.label}>Teléfono</Text>
            <TextInput
              style={styles.input}
              placeholder="+57 300 123 4567"
              value={form.phone}
              onChangeText={(text) => setForm({...form, phone: text})}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Rol *</Text>
          <View style={styles.pickerContainer}>
            <TouchableOpacity style={styles.pickerButton}>
              <Text style={styles.pickerText}>{form.role === 'estudiante' ? 'Estudiante' : form.role === 'profesor' ? 'Profesor' : 'Admin'}</Text>
              <Text style={styles.pickerArrow}>▼</Text>
            </TouchableOpacity>
          </View>
        </View>

        {form.role === 'estudiante' && (
          <View style={styles.section}>
            <Text style={styles.label}>Programa Académico</Text>
            <TextInput
              style={styles.input}
              placeholder="Ingeniería de Sistemas"
              value={form.program}
              onChangeText={(text) => setForm({...form, program: text})}
            />
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.label}>Contraseña *</Text>
          <TextInput
            style={styles.input}
            placeholder="Mínimo 8 caracteres"
            value={form.password}
            onChangeText={(text) => setForm({...form, password: text})}
            secureTextEntry
          />
        </View>

        <TouchableOpacity 
          style={[
            styles.createButton,
            (!form.name || !form.email || !form.document || !form.password) && styles.disabledButton
          ]}
          onPress={handleCreate}
          disabled={!form.name || !form.email || !form.document || !form.password}
        >
          <Text style={styles.createButtonText}>Crear Usuario</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showSuccess} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Feather name="check-circle" size={48} style={styles.modalIconStyle} />
            <Text style={styles.modalTitle}>Usuario Creado</Text>
            <Text style={styles.modalText}>
              El usuario {form.name} ha sido creado exitosamente
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setShowSuccess(false);
                navigation.goBack();
              }}
            >
              <Text style={styles.modalButtonText}>Aceptar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};