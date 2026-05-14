# Plataforma Académica - App Móvil

Aplicación móvil para gestión académica desarrollada con React Native y Expo.

## 📱 Características

- **3 Roles de Usuario**: Estudiante, Profesor, Administrador
- **Navegación por Tabs**: Cada rol tiene su propia interfaz optimizada
- **Onboarding**: Introducción de 3 pantallas para nuevos usuarios
- **Sistema completo**: Más de 30 pantallas cubriendo todo el ciclo académico

## 🎯 Pantallas Principales

### Estudiante
- Dashboard con resumen académico
- Lista de tareas y entregas
- Calificaciones y promedios
- Horario semanal
- Mensajería con profesores
- Perfil y configuración

### Profesor
- Dashboard con cursos y estadísticas
- Gestión de tareas y evaluaciones
- Tomar asistencia
- Vista de cursos y estudiantes
- Mensajería

### Administrador
- Dashboard con estadísticas institucionales
- Gestión de usuarios (estudiantes, profesores)
- Gestión de cursos y matrículas
- Control de pagos y reportes
- Auditoría del sistema
- Gestión de grupos y salones

## 🚀 Instalación

```bash
cd PlataformaAcademica
npm install
npx expo start
```

## 📲 Estructura del Proyecto

```
PlataformaAcademica/
├── App.js                      # Navegación principal
├── src/
│   ├── components/
│   │   ├── Header.js           # Barra superior
│   │   └── Card.js             # Tarjeta base
│   ├── navigation/
│   │   ├── StudentTabs.js      # Tabs para estudiante
│   │   ├── ProfesorTabs.js     # Tabs para profesor
│   │   ├── AdminTabs.js       # Tabs para admin
│   │   └── AppDrawer.js       # Menú lateral
│   ├── screens/
│   │   ├── Login.js
│   │   ├── Onboarding.js
│   │   ├── DashboardEstudiante.js
│   │   ├── DashboardProfesor.js
│   │   ├── DashboardAdmin.js
│   │   ├── VistaCurso.js
│   │   ├── Tareas.js
│   │   ├── Calificaciones.js
│   │   ├── Horario.js
│   │   ├── Mensajeria.js
│   │   ├── Perfil.js
│   │   ├── CrearTarea.js
│   │   ├── TomarAsistencia.js
│   │   ├── GestionUsuarios.js
│   │   ├── GestionCursos.js
│   │   ├── GestionPagos.js
│   │   ├── GestionMatriculas.js
│   │   ├── DetalleMatricula.js
│   │   ├── Reportes.js
│   │   ├── AuditoriaSistema.js
│   │   ├── GestionGruposSalones.js
│   │   ├── Configuracion.js
│   │   ├── CrearUsuario.js
│   │   ├── CrearMatricula.js
│   │   ├── DetallePago.js
│   │   ├── FlujoPago.js
│   │   └── ListaCursosProfesor.js
│   └── theme/
│       └── index.js            # Design System (colores, espaciados, tipografía)
├── package.json
└── app.json
```

## 🎨 Design System

La aplicación utiliza un sistema de design tokens centralizado:

- **Colores**: Primary (#2563EB), Success (#16A34A), Error (#DC2626)
- **Espaciados**: xs(4px), sm(8px), md(16px), lg(24px), xl(32px)
- **Tipografía**: Inter (400, 600, 700)
- **Bordes**: sm(8px), lg(12px)

## 📦 Tecnologías

- React Native
- Expo
- React Navigation (Stack + Tabs)
- JavaScript/JSX

## 🔧 Próximos Pasos

- [ ] Integración con backend (API REST)
- [ ] Autenticación real con JWT
- [ ] Notificaciones push
- [ ] Almacenamiento local (AsyncStorage)
- [ ] Modo oscuro
- [ ] Internacionalización (i18n)
- [ ] Pruebas unitarias

## 📄 Licencia

MIT
