import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { spacing, typography, borderRadius } from '../theme';
import { Feather } from '@expo/vector-icons';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockNotifications = [
  { id: 1, title: 'Tarea Calificada', message: 'Tu tarea "Ejercicios Cap. 1" ha sido calificada con 95', time: 'Hace 5 min', type: 'grade', unread: true },
  { id: 2, title: 'Nueva Tarea', message: 'Se ha publicado una nueva tarea en MAT-101: "Ejercicios Cap. 5"', time: 'Hace 30 min', type: 'task', unread: true },
  { id: 3, title: 'Asistencia Registrada', message: 'Tu asistencia para hoy ha sido registrada', time: 'Hace 1 hora', type: 'attendance', unread: false },
  { id: 4, title: 'Pago Confirmado', message: 'Tu pago por $2,500,000 ha sido procesado', time: 'Ayer', type: 'payment', unread: false },
  { id: 5, title: 'Mensaje Nuevo', message: 'Dr. García: Revisa el material de la clase', time: 'Ayer', type: 'message', unread: false },
  { id: 6, title: 'Recordatorio', message: 'Tienes una entrega pendiente para mañana', time: '2 días', type: 'reminder', unread: false },
];

export const Notificaciones = ({ navigation }) => {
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
    title: {
      fontSize: typography.sizes.xl,
      fontWeight: typography.weights.bold,
      color: colors.text.primary,
    },
    markAllRead: {
      color: colors.primary[600],
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.medium,
    },
    filterBar: {
      flexDirection: 'row',
      padding: spacing.md,
      gap: spacing.sm,
      flexWrap: 'wrap',
    },
    filterButton: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.card || colors.white,
    },
    filterActive: {
      backgroundColor: colors.primary[600],
    },
    filterText: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    filterTextActive: {
      color: colors.white,
    },
    listContent: {
      padding: spacing.lg,
      paddingTop: 0,
    },
    notificationCard: {
      flexDirection: 'row',
      alignItems: 'center',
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
    unreadCard: {
      backgroundColor: '#EFF6FF',
      borderLeftWidth: 3,
      borderLeftColor: colors.primary[600],
    },
    iconContainer: {
      position: 'relative',
      marginRight: spacing.md,
    },
    notificationIcon: {
      color: colors.text.secondary,
    },
    unreadDot: {
      position: 'absolute',
      top: -2,
      right: -2,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.primary[600],
    },
    notificationInfo: {
      flex: 1,
    },
    notificationTitle: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.medium,
      color: colors.text.primary,
      marginBottom: spacing.xs,
    },
    unreadTitle: {
      fontWeight: typography.weights.bold,
    },
    notificationMessage: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginBottom: spacing.xs,
    },
    notificationTime: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    arrow: {
      fontSize: 20,
      color: colors.text.secondary,
    },
  }));

  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' 
    ? notifications 
    : filter === 'unread' 
    ? notifications.filter(n => n.unread)
    : notifications.filter(n => n.type === filter);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const getIconName = (type) => {
    switch (type) {
      case 'grade': return 'bar-chart-2';
      case 'task': return 'edit-3';
      case 'attendance': return 'check-circle';
      case 'payment': return 'dollar-sign';
      case 'message': return 'message-square';
      case 'reminder': return 'clock';
      default: return 'bell';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notificaciones</Text>
        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllRead}>
            <Text style={styles.markAllRead}>Marcar todas leídas</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.filterBar}>
        {['all', 'unread', 'grade', 'task', 'message'].map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && styles.filterActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === 'all' ? 'Todas' : 
               f === 'unread' ? `No leídas (${unreadCount})` :
               f === 'grade' ? 'Notas' :
               f === 'task' ? 'Tareas' : 'Mensajes'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[
              styles.notificationCard,
              item.unread && styles.unreadCard
            ]}
          >
            <View style={styles.iconContainer}>
              <Feather name={getIconName(item.type)} size={24} style={styles.notificationIcon} />
              {item.unread && <View style={styles.unreadDot} />}
            </View>
            <View style={styles.notificationInfo}>
              <Text style={[
                styles.notificationTitle,
                item.unread && styles.unreadTitle
              ]}>
                {item.title}
              </Text>
              <Text style={styles.notificationMessage}>{item.message}</Text>
              <Text style={styles.notificationTime}>{item.time}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};


