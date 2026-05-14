import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import offlineService from './src/services/offlineService';
import { InstitutionProvider } from './src/theme/InstitutionContext';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';

// Screens
import { Login } from './src/screens/Login';
import { Onboarding } from './src/screens/Onboarding';
import { StudentTabs } from './src/navigation/StudentTabs';
import { ProfesorTabs } from './src/navigation/ProfesorTabs';
import { AdminTabs } from './src/navigation/AdminTabs';
import { VistaCurso } from './src/screens/VistaCurso';
import { Tareas } from './src/screens/Tareas';
import { Calificaciones } from './src/screens/Calificaciones';
import { Horario } from './src/screens/Horario';
import { Mensajeria } from './src/screens/Mensajeria';
import { Perfil } from './src/screens/Perfil';
import { CrearTarea } from './src/screens/CrearTarea';
import { TomarAsistencia } from './src/screens/TomarAsistencia';
import { GestionUsuarios } from './src/screens/GestionUsuarios';
import { GestionCursos } from './src/screens/GestionCursos';
import { GestionPagos } from './src/screens/GestionPagos';
import { GestionMatriculas } from './src/screens/GestionMatriculas';
import { DetalleMatricula } from './src/screens/DetalleMatricula';
import { Reportes } from './src/screens/Reportes';
import { AuditoriaSistema } from './src/screens/AuditoriaSistema';
import { GestionGruposSalones } from './src/screens/GestionGruposSalones';
import { Configuracion } from './src/screens/Configuracion';
import { CrearUsuario } from './src/screens/CrearUsuario';
import { CrearMatricula } from './src/screens/CrearMatricula';
import { DetallePago } from './src/screens/DetallePago';
import { FlujoPago } from './src/screens/FlujoPago';
import { ListaCursosProfesor } from './src/screens/ListaCursosProfesor';
import { Ayuda } from './src/screens/Ayuda';
import { Notificaciones } from './src/screens/Notificaciones';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { isDarkMode, colors } = useTheme();

  useEffect(() => {
    // Initialize offline service
    offlineService.init();
    
    return () => {
      // Cleanup
      offlineService.destroy();
    };
  }, []);

  return (
    <>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <NavigationContainer
        theme={{
          dark: isDarkMode,
          colors: {
            primary: colors.primary[600],
            background: colors.background,
            card: colors.white,
            text: colors.text.primary,
            border: colors.border,
            notification: colors.primary[600],
          },
          fonts: {
            regular: { fontFamily: 'System', fontWeight: '400' },
            medium: { fontFamily: 'System', fontWeight: '500' },
            bold: { fontFamily: 'System', fontWeight: '700' },
            heavy: { fontFamily: 'System', fontWeight: '800' },
          },
        }}
      >
        <Stack.Navigator initialRouteName="Onboarding">
          <Stack.Screen name="Onboarding" component={Onboarding} options={{ headerShown: false }} />
          <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
          <Stack.Screen name="StudentTabs" component={StudentTabs} options={{ headerShown: false }} />
          <Stack.Screen name="ProfesorTabs" component={ProfesorTabs} options={{ headerShown: false }} />
          <Stack.Screen name="AdminTabs" component={AdminTabs} options={{ headerShown: false }} />
          <Stack.Screen name="VistaCurso" component={VistaCurso} options={{ headerShown: false }} />
          <Stack.Screen name="Tareas" component={Tareas} options={{ headerShown: false }} />
          <Stack.Screen name="Calificaciones" component={Calificaciones} options={{ headerShown: false }} />
          <Stack.Screen name="Horario" component={Horario} options={{ headerShown: false }} />
          <Stack.Screen name="Mensajeria" component={Mensajeria} options={{ headerShown: false }} />
          <Stack.Screen name="Perfil" component={Perfil} options={{ headerShown: false }} />
          <Stack.Screen name="CrearTarea" component={CrearTarea} options={{ headerShown: false }} />
          <Stack.Screen name="TomarAsistencia" component={TomarAsistencia} options={{ headerShown: false }} />
          <Stack.Screen name="GestionUsuarios" component={GestionUsuarios} options={{ headerShown: false }} />
          <Stack.Screen name="GestionCursos" component={GestionCursos} options={{ headerShown: false }} />
          <Stack.Screen name="GestionPagos" component={GestionPagos} options={{ headerShown: false }} />
          <Stack.Screen name="GestionMatriculas" component={GestionMatriculas} options={{ headerShown: false }} />
          <Stack.Screen name="DetalleMatricula" component={DetalleMatricula} options={{ headerShown: false }} />
          <Stack.Screen name="Reportes" component={Reportes} options={{ headerShown: false }} />
          <Stack.Screen name="AuditoriaSistema" component={AuditoriaSistema} options={{ headerShown: false }} />
          <Stack.Screen name="GestionGruposSalones" component={GestionGruposSalones} options={{ headerShown: false }} />
          <Stack.Screen name="Configuracion" component={Configuracion} options={{ headerShown: false }} />
          <Stack.Screen name="CrearUsuario" component={CrearUsuario} options={{ headerShown: false }} />
          <Stack.Screen name="CrearMatricula" component={CrearMatricula} options={{ headerShown: false }} />
          <Stack.Screen name="DetallePago" component={DetallePago} options={{ headerShown: false }} />
          <Stack.Screen name="FlujoPago" component={FlujoPago} options={{ headerShown: false }} />
          <Stack.Screen name="ListaCursosProfesor" component={ListaCursosProfesor} options={{ headerShown: false }} />
          <Stack.Screen name="Ayuda" component={Ayuda} options={{ headerShown: false }} />
          <Stack.Screen name="Notificaciones" component={Notificaciones} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default function App() {
  return (
    <InstitutionProvider>
      <ThemeProvider>
        <AppNavigator />
      </ThemeProvider>
    </InstitutionProvider>
  );
}
