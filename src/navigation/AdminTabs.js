import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { DashboardAdmin } from '../screens/DashboardAdmin';
import { GestionUsuarios } from '../screens/GestionUsuarios';
import { GestionCursos } from '../screens/GestionCursos';
import { GestionPagos } from '../screens/GestionPagos';
import { GestionMatriculas } from '../screens/GestionMatriculas';
import { Reportes } from '../screens/Reportes';
import { Configuracion } from '../screens/Configuracion';

const ICONS = {
  Inicio: 'home',
  Usuarios: 'users',
  Cursos: 'book-open',
  Pagos: 'dollar-sign',
  Reportes: 'bar-chart-2',
  Config: 'settings',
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

export const AdminTabs = ({ navigation }) => {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = React.useState('Inicio');

  const renderScreen = () => {
    switch (activeTab) {
      case 'Inicio': return <DashboardAdmin navigation={navigation} />;
      case 'Usuarios': return <GestionUsuarios navigation={navigation} />;
      case 'Cursos': return <GestionCursos navigation={navigation} />;
      case 'Pagos': return <GestionPagos navigation={navigation} />;
      case 'Reportes': return <Reportes navigation={navigation} />;
      case 'Config': return <Configuracion navigation={navigation} />;
      default: return <DashboardAdmin navigation={navigation} />;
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
          {['Inicio', 'Usuarios', 'Cursos', 'Pagos', 'Reportes', 'Config'].map((tab) => (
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
