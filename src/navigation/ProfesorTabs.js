import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { DashboardProfesor } from '../screens/DashboardProfesor';
import { VistaCurso } from '../screens/VistaCurso';
import { CrearTarea } from '../screens/CrearTarea';
import { TomarAsistencia } from '../screens/TomarAsistencia';
import { Mensajeria } from '../screens/Mensajeria';
import { Perfil } from '../screens/Perfil';

const ICONS = {
  Inicio: 'home',
  Cursos: 'book-open',
  Tareas: 'edit-3',
  Asistencia: 'check-square',
  Chat: 'message-square',
  Perfil: 'user',
};

const TAB_BAR_HORIZONTAL_PADDING = spacing.md;
const TAB_BAR_BOTTOM_PADDING = spacing.md;
const TAB_BAR_VERTICAL_PADDING = spacing.sm;
const TAB_ITEM_MIN_HEIGHT = 52;

const TabIcon = ({ name, focused }) => {
  const { colors, isDarkMode } = useTheme();
  const inactiveColor = isDarkMode ? 'rgba(255,255,255,0.5)' : '#666666';
  return (
    <View style={styles.tabItem}>
      {focused ? (
        <LinearGradient
          colors={[colors.primary[500], colors.primary[600]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.activeTabBg}
        >
          <Feather name={ICONS[name]} size={16} color="#FFFFFF" />
        </LinearGradient>
      ) : (
        <Feather name={ICONS[name]} size={16} color={inactiveColor} />
      )}
      <Text style={[
        styles.tabLabel,
        { color: focused ? (colors.link || colors.primary[600]) : inactiveColor },
        focused && styles.tabLabelFocused
      ]}>
        {name}
      </Text>
    </View>
  );
};

export const ProfesorTabs = ({ navigation }) => {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = React.useState('Inicio');

  const renderScreen = () => {
    switch (activeTab) {
      case 'Inicio': return <DashboardProfesor navigation={navigation} />;
      case 'Cursos': return <VistaCurso navigation={navigation} />;
      case 'Tareas': return <CrearTarea navigation={navigation} />;
      case 'Asistencia': return <TomarAsistencia navigation={navigation} />;
      case 'Chat': return <Mensajeria navigation={navigation} />;
      case 'Perfil': return <Perfil navigation={navigation} />;
      default: return <DashboardProfesor navigation={navigation} />;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {renderScreen()}
      </View>
      <View style={[styles.tabBarWrapper, { paddingBottom: Math.max(insets.bottom, spacing.sm) + TAB_BAR_BOTTOM_PADDING }]}>
        <LinearGradient
          colors={isDarkMode ? ['rgba(30,41,59,1)', 'rgba(15,23,42,1)'] : ['rgba(255,255,255,1)', 'rgba(248,250,252,1)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.tabBar, { borderColor: isDarkMode ? '#334155' : '#E2E8F0' }]}
        >
          {['Inicio', 'Cursos', 'Tareas', 'Asistencia', 'Chat', 'Perfil'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={styles.tabItemContainer}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.7}
            >
              <TabIcon name={tab} focused={activeTab === tab} />
            </TouchableOpacity>
          ))}
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  tabBarWrapper: {
    paddingHorizontal: TAB_BAR_HORIZONTAL_PADDING,
    paddingTop: spacing.xs,
  },
  tabBar: {
    flexDirection: 'row',
    borderRadius: 16,
    paddingVertical: TAB_BAR_VERTICAL_PADDING,
    paddingHorizontal: spacing.xs,
    borderWidth: 1,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  tabItemContainer: {
    flex: 1,
    alignItems: 'center',
    minHeight: TAB_ITEM_MIN_HEIGHT,
    justifyContent: 'center',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  activeTabBg: {
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: typography.weights.medium,
    marginTop: 2,
  },
  tabLabelFocused: {
    fontWeight: typography.weights.bold,
  },
});
