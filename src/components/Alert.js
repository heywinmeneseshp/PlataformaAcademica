import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeContext';

export const Alert = ({ visible, title, message, buttons = [], onClose }) => {
  const { colors } = useTheme();
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.container, { backgroundColor: colors.card || colors.white }]}>
          {title && <Text style={[styles.title, { color: colors.text.primary }]}>{title}</Text>}
          <Text style={[styles.message, { color: colors.text.secondary }]}>{message}</Text>

          <View style={[
            styles.buttonContainer,
            buttons.length <= 2 && styles.buttonRow
          ]}>
            {buttons.map((button, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.button,
                  { backgroundColor: colors.primary[600] },
                  button.type === 'destructive' && { backgroundColor: colors.error },
                  button.type === 'cancel' && { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.border },
                  buttons.length > 2 && styles.fullWidthButton,
                ]}
                onPress={() => {
                  if (button.onPress) button.onPress();
                  if (onClose) onClose();
                }}
              >
                <Text style={[
                  styles.buttonText,
                  button.type === 'cancel' && { color: colors.text.primary },
                ]}>
                  {button.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const useAlert = () => {
  const [alertConfig, setAlertConfig] = React.useState(null);

  const showAlert = ({ title, message, buttons }) => {
    setAlertConfig({ title, message, buttons });
  };

  const hideAlert = () => {
    setAlertConfig(null);
  };

  const AlertComponent = alertConfig ? (
    <Alert
      visible={!!alertConfig}
      title={alertConfig.title}
      message={alertConfig.message}
      buttons={alertConfig.buttons}
      onClose={hideAlert}
    />
  ) : null;

  return {
    showAlert,
    hideAlert,
    AlertComponent,
  };
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  container: {
    borderRadius: 12,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 340,
  },
  title: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  message: {
    fontSize: typography.sizes.md,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  buttonContainer: {
    gap: spacing.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  fullWidthButton: {
    width: '100%',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
  },
});
