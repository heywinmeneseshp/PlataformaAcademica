import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, TextInput } from 'react-native';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { useInstitution } from '../theme/InstitutionContext';
import { useThemedStyles } from '../hooks/useThemedStyles';

export const Configuracion = ({ navigation }) => {
  const theme = useTheme();
  const { config: instConfig, updateConfig } = useInstitution();
  const c = theme.colors;
  const switchTrackColor = {
    false: c.switch?.inactiveTrack || c.border,
    true: c.switch?.activeTrack || c.primary[600],
  };
  const switchThumbColor = c.switch?.activeThumb || c.white;

  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
    },
    section: {
      marginBottom: spacing.lg,
    },
    sectionTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.bold,
      marginBottom: spacing.md,
    },
    inputGroup: {
      marginBottom: spacing.md,
    },
    label: {
      fontSize: typography.sizes.sm,
      marginBottom: spacing.xs,
    },
    input: {
      borderRadius: 8,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: typography.sizes.md,
    },
    saveButton: {
      borderRadius: 8,
      paddingVertical: spacing.md,
      alignItems: 'center',
    },
    saveButtonText: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    toggleRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    toggleInfo: {
      flex: 1,
    },
    toggleTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
    },
    toggleDescription: {
      fontSize: typography.sizes.sm,
      marginTop: 2,
    },
    divider: {
      height: 1,
      marginVertical: spacing.sm,
    },
    menuItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: spacing.xs,
    },
    menuText: {
      fontSize: typography.sizes.md,
    },
    menuRight: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    menuValue: {
      fontSize: typography.sizes.md,
      marginRight: spacing.sm,
    },
    menuArrow: {
      fontSize: 20,
    },
    logoutButton: {
      borderRadius: 8,
      paddingVertical: spacing.md,
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    logoutText: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    version: {
      textAlign: 'center',
      fontSize: typography.sizes.sm,
      marginBottom: spacing.xl,
    },
    colorPreview: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      marginBottom: spacing.md,
    },
    colorSwatch: {
      width: 24,
      height: 24,
      borderRadius: 4,
    },
    colorHex: {
      fontSize: typography.sizes.sm,
      fontFamily: 'monospace',
    },
    editActions: {
      flexDirection: 'row',
      gap: spacing.sm,
      marginTop: spacing.sm,
    },
    configButton: {
      flex: 1,
      borderRadius: 8,
      paddingVertical: spacing.md,
      alignItems: 'center',
    },
    configButtonText: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
    editButton: {
      borderRadius: 8,
      borderWidth: 1,
      paddingVertical: spacing.sm,
      alignItems: 'center',
      marginTop: spacing.sm,
    },
    editButtonText: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
    },
  }));

  const [instName, setInstName] = React.useState(instConfig.name);
  const [instColor, setInstColor] = React.useState(instConfig.colors?.primary || '#2563EB');
  const [editingInstitution, setEditingInstitution] = React.useState(false);

  const [perfil, setPerfil] = useState({
    nombre: 'Juan Pérez',
    email: 'juan.perez@universidad.edu',
    telefono: '+57 300 123 4567',
  });

  const [notificaciones, setNotificaciones] = useState({
    tareas: true,
    calendario: true,
    mensajes: true,
    emails: false,
  });

  const [privacidad, setPrivacidad] = useState({
    perfilPublico: true,
    mostrarAsistencia: false,
  });

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Header title="Configuración" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: c.text.primary }]}>Información del Perfil</Text>
          <Card>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: c.text.secondary }]}>Nombre completo</Text>
              <TextInput
                style={[styles.input, { backgroundColor: c.input, color: c.text.primary }]}
                value={perfil.nombre}
                onChangeText={(text) => setPerfil({...perfil, nombre: text})}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: c.text.secondary }]}>Correo electrónico</Text>
              <TextInput
                style={[styles.input, { backgroundColor: c.input, color: c.text.primary }]}
                value={perfil.email}
                onChangeText={(text) => setPerfil({...perfil, email: text})}
                keyboardType="email-address"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: c.text.secondary }]}>Teléfono</Text>
              <TextInput
                style={[styles.input, { backgroundColor: c.input, color: c.text.primary }]}
                value={perfil.telefono}
                onChangeText={(text) => setPerfil({...perfil, telefono: text})}
                keyboardType="phone-pad"
              />
            </View>
            <TouchableOpacity style={[styles.saveButton, { backgroundColor: c.primary[600] }]}>
              <Text style={[styles.saveButtonText, { color: c.white }]}>Guardar Cambios</Text>
            </TouchableOpacity>
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: c.text.primary }]}>Notificaciones</Text>
          <Card>
            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={[styles.toggleTitle, { color: c.text.primary }]}>Recordatorios de tareas</Text>
                <Text style={[styles.toggleDescription, { color: c.text.secondary }]}>Recibe alertas antes de vence una tarea</Text>
              </View>
              <Switch
                value={notificaciones.tareas}
                onValueChange={(value) => setNotificaciones({...notificaciones, tareas: value})}
                trackColor={switchTrackColor}
                thumbColor={switchThumbColor}
              />
            </View>
            <View style={[styles.divider, { backgroundColor: c.border }]} />
            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={[styles.toggleTitle, { color: c.text.primary }]}>Evento del calendario</Text>
                <Text style={[styles.toggleDescription, { color: c.text.secondary }]}>recordatorios de clase y evaluaciones</Text>
              </View>
              <Switch
                value={notificaciones.calendario}
                onValueChange={(value) => setNotificaciones({...notificaciones, calendario: value})}
                trackColor={switchTrackColor}
                thumbColor={switchThumbColor}
              />
            </View>
            <View style={[styles.divider, { backgroundColor: c.border }]} />
            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={[styles.toggleTitle, { color: c.text.primary }]}>Mensajes</Text>
                <Text style={[styles.toggleDescription, { color: c.text.secondary }]}>Nuevos mensajes de profesores</Text>
              </View>
              <Switch
                value={notificaciones.mensajes}
                onValueChange={(value) => setNotificaciones({...notificaciones, mensajes: value})}
                trackColor={switchTrackColor}
                thumbColor={switchThumbColor}
              />
            </View>
            <View style={[styles.divider, { backgroundColor: c.border }]} />
            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={[styles.toggleTitle, { color: c.text.primary }]}>Correo electrónico</Text>
                <Text style={[styles.toggleDescription, { color: c.text.secondary }]}>Resumen semanal al correo</Text>
              </View>
              <Switch
                value={notificaciones.emails}
                onValueChange={(value) => setNotificaciones({...notificaciones, emails: value})}
                trackColor={switchTrackColor}
                thumbColor={switchThumbColor}
              />
            </View>
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: c.text.primary }]}>Privacidad</Text>
          <Card>
            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={[styles.toggleTitle, { color: c.text.primary }]}>Perfil público</Text>
                <Text style={[styles.toggleDescription, { color: c.text.secondary }]}>Otros usuarios pueden ver tu perfil</Text>
              </View>
              <Switch
                value={privacidad.perfilPublico}
                onValueChange={(value) => setPrivacidad({...privacidad, perfilPublico: value})}
                trackColor={switchTrackColor}
                thumbColor={switchThumbColor}
              />
            </View>
            <View style={[styles.divider, { backgroundColor: c.border }]} />
            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={[styles.toggleTitle, { color: c.text.primary }]}>Mostrar asistencia</Text>
                <Text style={[styles.toggleDescription, { color: c.text.secondary }]}>Ver porcentaje de asistencia en mis cursos</Text>
              </View>
              <Switch
                value={privacidad.mostrarAsistencia}
                onValueChange={(value) => setPrivacidad({...privacidad, mostrarAsistencia: value})}
                trackColor={switchTrackColor}
                thumbColor={switchThumbColor}
              />
            </View>
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: c.text.primary }]}>Seguridad</Text>
          <Card>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={[styles.menuText, { color: c.text.primary }]}>Cambiar contraseña</Text>
              <Text style={[styles.menuArrow, { color: c.text.secondary }]}>›</Text>
            </TouchableOpacity>
            <View style={[styles.divider, { backgroundColor: c.border }]} />
            <TouchableOpacity style={styles.menuItem}>
              <Text style={[styles.menuText, { color: c.text.primary }]}>Autenticación de dos factores</Text>
              <Text style={[styles.menuArrow, { color: c.text.secondary }]}>›</Text>
            </TouchableOpacity>
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: c.text.primary }]}>Institución</Text>
          <Card>
            {editingInstitution ? (
              <>
                <View style={styles.inputGroup}>
                  <Text style={[styles.label, { color: c.text.secondary }]}>Nombre de la institución</Text>
                  <TextInput
                    style={[styles.input, { backgroundColor: c.input, color: c.text.primary }]}
                    value={instName}
                    onChangeText={setInstName}
                    placeholder="Ej: Universidad Ejemplo"
                    placeholderTextColor={c.text.secondary}
                  />
                </View>
                <View style={styles.inputGroup}>
                  <Text style={[styles.label, { color: c.text.secondary }]}>Color primario (hex)</Text>
                  <TextInput
                    style={[styles.input, { backgroundColor: c.input, color: c.text.primary }]}
                    value={instColor}
                    onChangeText={setInstColor}
                    placeholder="#2563EB"
                    placeholderTextColor={c.text.secondary}
                    autoCapitalize="none"
                  />
                </View>
                <View style={styles.colorPreview}>
                  <View style={[styles.colorSwatch, { backgroundColor: instColor }]} />
                  <Text style={[styles.colorHex, { color: c.text.secondary }]}>{instColor}</Text>
                </View>
                <View style={styles.editActions}>
                  <TouchableOpacity
                    style={[styles.configButton, { backgroundColor: c.primary[600] }]}
                    onPress={() => {
                      updateConfig({ name: instName, colors: { primary: instColor } });
                      setEditingInstitution(false);
                    }}
                  >
                    <Text style={[styles.configButtonText, { color: c.white }]}>Guardar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.configButton, { backgroundColor: c.background }]}
                    onPress={() => {
                      setInstName(instConfig.name);
                      setInstColor(instConfig.colors?.primary || '#2563EB');
                      setEditingInstitution(false);
                    }}
                  >
                    <Text style={[styles.configButtonText, { color: c.text.secondary }]}>Cancelar</Text>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <>
                <View style={styles.menuItem}>
                  <View>
                    <Text style={[styles.menuText, { color: c.text.primary }]}>Nombre</Text>
                    <Text style={[styles.toggleDescription, { color: c.text.secondary }]}>{instConfig.name}</Text>
                  </View>
                </View>
                <View style={[styles.divider, { backgroundColor: c.border }]} />
                <View style={styles.menuItem}>
                  <View>
                    <Text style={[styles.menuText, { color: c.text.primary }]}>Color institucional</Text>
                    <View style={styles.colorPreview}>
                      <View style={[styles.colorSwatch, { backgroundColor: instConfig.colors?.primary || '#2563EB' }]} />
                      <Text style={[styles.colorHex, { color: c.text.secondary }]}>{instConfig.colors?.primary || '#2563EB'}</Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  style={[styles.editButton, { borderColor: c.primary[600] }]}
                  onPress={() => setEditingInstitution(true)}
                >
                  <Text style={[styles.editButtonText, { color: c.primary[600] }]}>Editar</Text>
                </TouchableOpacity>
              </>
            )}
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: c.text.primary }]}>Aplicación</Text>
          <Card>
            <View style={styles.menuItem}>
              <View>
                <Text style={[styles.menuText, { color: c.text.primary }]}>Modo oscuro</Text>
                <Text style={[styles.toggleDescription, { color: c.text.secondary }]}>Cambia el tema visual de la app</Text>
              </View>
              <View style={styles.menuRight}>
                <Text style={[styles.menuValue, { color: c.text.secondary }]}>{theme.isDarkMode ? 'Oscuro' : 'Claro'}</Text>
                <Switch
                  value={theme.isDarkMode}
                  onValueChange={theme.setThemeMode}
                  trackColor={switchTrackColor}
                  thumbColor={switchThumbColor}
                />
              </View>
            </View>
            <View style={[styles.divider, { backgroundColor: c.border }]} />
            <TouchableOpacity style={styles.menuItem}>
              <Text style={[styles.menuText, { color: c.text.primary }]}>Idioma</Text>
              <View style={styles.menuRight}>
                <Text style={[styles.menuValue, { color: c.text.secondary }]}>Español</Text>
                <Text style={[styles.menuArrow, { color: c.text.secondary }]}>›</Text>
              </View>
            </TouchableOpacity>
            <View style={[styles.divider, { backgroundColor: c.border }]} />
            <TouchableOpacity style={styles.menuItem}>
              <Text style={[styles.menuText, { color: c.text.primary }]}>Tamaño de texto</Text>
              <View style={styles.menuRight}>
                <Text style={[styles.menuValue, { color: c.text.secondary }]}>Normal</Text>
                <Text style={[styles.menuArrow, { color: c.text.secondary }]}>›</Text>
              </View>
            </TouchableOpacity>
          </Card>
        </View>

        <TouchableOpacity style={[styles.logoutButton, { backgroundColor: c.error }]}>
          <Text style={[styles.logoutText, { color: c.white }]}>Cerrar Sesión</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: c.text.secondary }]}>Versión 1.0.0</Text>
      </ScrollView>
    </View>
  );
};
