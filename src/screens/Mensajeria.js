import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { spacing, typography, borderRadius } from '../theme';
import { useThemedStyles } from '../hooks/useThemedStyles';

const mockConversations = [
  { id: 1, name: 'Dr. Carlos García', avatar: 'CG', lastMessage: 'Revisa el resultado del examen', time: '10:30', unread: 2, course: 'MAT-101' },
  { id: 2, name: 'Dra. María López', avatar: 'ML', lastMessage: 'La Clase de mañana se cancela', time: '9:15', unread: 1, course: 'FIS-201' },
  { id: 3, name: 'Ing. Pedro Martínez', avatar: 'PM', lastMessage: 'Entrega el proyecto antes del viernes', time: 'Ayer', unread: 0, course: 'PRO-301' },
  { id: 4, name: 'Secretaría Académica', avatar: 'SA', lastMessage: 'Tu solicitud ha sido procesada', time: 'Ayer', unread: 0, course: 'Administración' },
  { id: 5, name: 'Ana Martínez', avatar: 'AM', lastMessage: 'Gracias por la ayuda con la tarea', time: 'Lunes', unread: 0, course: 'Compañero' },
];

const mockMessages = [
  { id: 1, sender: 'other', text: 'Hola Juan, tengo una pregunta sobre la tarea', time: '10:00' },
  { id: 2, sender: 'me', text: 'Claro, dime', time: '10:05' },
  { id: 3, sender: 'other', text: '¿Para cuándo hay que entregarla?', time: '10:10' },
  { id: 4, sender: 'me', text: 'El viernes antes de las 11:59 PM', time: '10:15' },
  { id: 5, sender: 'other', text: 'Perfecto, gracias!', time: '10:30' },
];

export const Mensajeria = ({ navigation }) => {
  const styles = useThemedStyles(({ colors }) => StyleSheet.create({
    container: {
      flex: 1,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      borderRadius: 12,
      margin: spacing.lg,
      marginBottom: spacing.sm,
    },
    searchInput: {
      flex: 1,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.sm,
      fontSize: typography.sizes.md,
      color: colors.text.primary,
    },
    searchIcon: {
      fontSize: 18,
      color: colors.text.secondary,
    },
    listContent: {
      padding: spacing.lg,
      paddingTop: 0,
      paddingBottom: spacing.md,
    },
    conversationItem: {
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
    avatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primary[600],
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: spacing.md,
    },
    avatarText: {
      color: colors.white,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.bold,
    },
    conversationInfo: {
      flex: 1,
    },
    conversationHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    conversationName: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    conversationTime: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
    },
    conversationCourse: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
      marginTop: 2,
    },
    lastMessage: {
      fontSize: typography.sizes.sm,
      color: colors.text.secondary,
      marginTop: spacing.xs,
    },
    unreadMessage: {
      fontWeight: typography.weights.semibold,
      color: colors.text.primary,
    },
    unreadBadge: {
      backgroundColor: colors.primary[600],
      borderRadius: 10,
      minWidth: 20,
      height: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    unreadText: {
      color: colors.white,
      fontSize: typography.sizes.xs,
      fontWeight: typography.weights.bold,
    },
    chatContainer: {
      flex: 1,
      backgroundColor: colors.background,
    },
    chatHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primary[600],
      padding: spacing.md,
      paddingTop: spacing.md + 36,
      borderBottomWidth: 0,
    },
    backButton: {
      color: '#FFFFFF',
      fontSize: typography.sizes.md,
      marginRight: spacing.md,
    },
    chatHeaderInfo: {
      flex: 1,
    },
    chatName: {
      fontSize: typography.sizes.md,
      fontWeight: typography.weights.semibold,
      color: '#FFFFFF',
    },
    chatCourse: {
      fontSize: typography.sizes.sm,
      color: 'rgba(255,255,255,0.7)',
    },
    messagesList: {
      flex: 1,
      padding: spacing.md,
    },
    messageBubble: {
      maxWidth: '80%',
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.sm,
    },
    myMessage: {
      alignSelf: 'flex-end',
      backgroundColor: colors.primary[600],
    },
    otherMessage: {
      alignSelf: 'flex-start',
      backgroundColor: colors.card || colors.white,
    },
    myMessageText: {
      color: '#FFFFFF',
      fontSize: typography.sizes.md,
    },
    otherMessageText: {
      color: colors.text.primary,
      fontSize: typography.sizes.md,
    },
    messageTime: {
      fontSize: typography.sizes.xs,
      color: colors.text.secondary,
      marginTop: spacing.xs,
    },
    myMessageTime: {
      color: 'rgba(255,255,255,0.78)',
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card || colors.white,
      padding: spacing.md,
      paddingBottom: spacing.md + 20,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      gap: spacing.sm,
    },
    messageInput: {
      flex: 1,
      backgroundColor: colors.background,
      borderRadius: borderRadius.lg,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: typography.sizes.md,
      color: colors.text.primary,
    },
    sendButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.primary[600],
      justifyContent: 'center',
      alignItems: 'center',
    },
    sendIcon: {
      color: colors.white,
      fontSize: 18,
    },
  }));

  const [selectedChat, setSelectedChat] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = searchQuery
    ? mockConversations.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.course.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : mockConversations;

  const handleOpenChat = (chat) => {
    setSelectedChat(chat);
    setShowChat(true);
  };

  const renderChat = () => (
    <KeyboardAvoidingView
      style={styles.chatContainer}
      behavior="padding"
    >
      <View style={styles.chatHeader}>
        <TouchableOpacity onPress={() => setShowChat(false)}>
          <Text style={styles.backButton}>← Volver</Text>
        </TouchableOpacity>
        <View style={styles.chatHeaderInfo}>
          <Text style={styles.chatName}>{selectedChat.name}</Text>
          <Text style={styles.chatCourse}>{selectedChat.course}</Text>
        </View>
      </View>

      <ScrollView style={styles.messagesList}>
        {mockMessages.map((msg) => (
          <View 
            key={msg.id} 
            style={[
              styles.messageBubble,
              msg.sender === 'me' ? styles.myMessage : styles.otherMessage
            ]}
          >
            <Text style={
              msg.sender === 'me' ? styles.myMessageText : styles.otherMessageText
            }>
              {msg.text}
            </Text>
            <Text style={[styles.messageTime, msg.sender === 'me' && styles.myMessageTime]}>{msg.time}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.messageInput}
          placeholder="Escribe un mensaje..."
          placeholderTextColor={styles.searchIcon.color}
          value={newMessage}
          onChangeText={setNewMessage}
          multiline={true}
        />
        <TouchableOpacity style={styles.sendButton}>
          <Text style={styles.sendIcon}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );

  return (
    <View style={styles.container}>
      {!showChat ? (
        <>
          <Header title="Mensajes" />
          
          <View style={styles.searchContainer}>
            <Feather name="search" size={18} color={styles.searchIcon.color} style={{ marginLeft: spacing.sm }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar conversaciones..."
              placeholderTextColor={styles.searchIcon.color}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <FlatList
            data={filteredConversations}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <TouchableOpacity 
                style={styles.conversationItem}
                onPress={() => handleOpenChat(item)}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{item.avatar}</Text>
                </View>
                <View style={styles.conversationInfo}>
                  <View style={styles.conversationHeader}>
                    <Text style={styles.conversationName}>{item.name}</Text>
                    <Text style={styles.conversationTime}>{item.time}</Text>
                  </View>
                  <Text style={styles.conversationCourse}>{item.course}</Text>
                  <Text style={[
                    styles.lastMessage,
                    item.unread > 0 && styles.unreadMessage
                  ]}>
                    {item.lastMessage}
                  </Text>
                </View>
                {item.unread > 0 && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unread}</Text>
                  </View>
                )}
              </TouchableOpacity>
            )}
          />
        </>
      ) : (
        renderChat()
      )}
    </View>
  );
};
