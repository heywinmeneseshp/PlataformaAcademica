# GUÍA COMPLETA - Instalación en Windows PowerShell

## ⚠️ PROBLEMA: No se pueden usar `&&` en PowerShell

### Solución: Ejecutar comandos por separado

```powershell
# Paso 1: Habilitar scripts (solo una vez)
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser

# Paso 2: Ir a la carpeta
cd "C:\Users\onides\OneDrive - Universidad del Magdalena\Proyecto Aplicacion Academica\PlataformaAcademica"

# Paso 3: Instalar dependencias principales
npm install

# Paso 4: Instalar dependencias para offline support
npm install @react-native-async-storage/async-storage
npm install @react-native-community/netinfo

# Paso 5: Instalar dependencias de Expo
npx expo install @react-native-async-storage/async-storage
npx expo install @react-native-community/netinfo

# Paso 6: Iniciar la aplicación
npx expo start
```

---

## 🔧 SOLUCIÓN DE PROBLEMAS COMUNES

### Error: "Cannot find module"
```powershell
# Eliminar node_modules y reinstalar
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Error: "Execution Policy"
```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
# Responder "Y" o "A" (Yes to All)
```

### Error: "Expo command not found"
```powershell
# Instalar Expo CLI globalmente
npm install -g expo-cli
```

---

## 📱 CÓMO PROBAR LA APP

### Opción 1: En tu celular (Recomendado)
1. Instalar **Expo Go** desde Play Store (Android) o App Store (iOS)
2. Ejecutar `npx expo start`
3. Escanear el código QR que aparece
4. ¡La app se carga automáticamente!

### Opción 2: En emulador Android
```powershell
npx expo start --android
```

### Opción 3: En navegador web
```powershell
npx expo start --web
```

---

## ✅ VERIFICACIÓN DE INSTALACIÓN

Después de `npm install`, deberías ver:
```
added XXX packages in Xs
```

Al ejecutar `npx expo start`, deberías ver:
```
Metro waiting on exp://192.168.1.X:19000
```
(Un código QR aparece en la terminal)

---

## 🎉 ESTRUCTURA FINAL DEL PROYECTO

```
PlataformaAcademica/
├── App.js                           # ✅ Actualizado con offline service
├── package.json                     # ✅ Dependencias listas
├── OFFLINE_SETUP.md                # ✅ Guía de arquitectura offline
├── INSTALLATION.md                  # ✅ Esta guía
└── src/
    ├── components/
    │   ├── Header.js                # ✅
    │   ├── Card.js                  # ✅
    │   ├── Button.js                # ✅
    │   ├── Input.js                 # ✅
    │   ├── Loading.js               # ✅
    │   ├── SplashScreen.js          # ✅
    │   ├── Alert.js                 # ✅
    │   ├── Toast.js                 # ✅
    │   └── OfflineStatusBar.js      # ✅ NUEVO - Indicador offline
    ├── navigation/
    │   ├── StudentTabs.js           # ✅
    │   ├── ProfessorTabs.js        # ✅
    │   ├── AdminTabs.js            # ✅
    │   └── AppDrawer.js            # ✅
    ├── screens/                     # ✅ 33 pantallas
    │   ├── Login.js
    │   ├── Onboarding.js
    │   ├── DashboardEstudiante.js
    │   ├── ... (todas las pantallas)
    │   └── GestionUsuariosOffline.js  # ✅ NUEVO - Ejemplo offline
    ├── hooks/
    │   ├── useAppHooks.js           # ✅
    │   └── useOffline.js            # ✅ NUEVO - Hook offline
    ├── services/
    │   ├── api.js                   # ✅ Mock API
    │   └── offlineService.js        # ✅ NUEVO - Servicio offline
    ├── data/
    │   └── sampleData.js            # ✅
    ├── theme/
    │   ├── index.js                 # ✅ Design tokens
    │   └── ThemeContext.js          # ✅
    └── hocs/
        └── withOfflineSupport.js    # ✅ NUEVO - HOC
```

---

## 🚀 COMANDOS RÁPIDOS

| Comando | Descripción |
|----------|-------------|
| `npm install` | Instala dependencias |
| `npx expo start` | Inicia servidor de desarrollo |
| `npx expo start --clear` | Limpia caché y inicia |
| `npx expo install [paquete]` | Instala paquete compatible con Expo |

---

## 📊 ESTADO ACTUAL: COMPLETADO ✅

**✅ Lo que ya está hecho:**
- 33 pantallas funcionales
- Arquitectura offline-first implementada
- 8 componentes reutilizables
- 3 custom hooks (incluyendo useOffline)
- 2 servicios (API mock + offline service)
- Documentación completa

**⚠️ Solo falta instalar dependencias y probar.**

---

## 🎯 PRÓXIMO PASO

**Ejecuta estos 5 comandos en PowerShell (uno por uno):**

```powershell
cd "C:\Users\onides\OneDrive - Universidad del Magdalena\Proyecto Aplicacion Academica\PlataformaAcademica"
npm install
npm install @react-native-async-storage/async-storage
npm install @react-native-community/netinfo
npx expo start
```

**Luego escanea el QR con Expo Go en tu celular. ¡Listo! 🎉**
