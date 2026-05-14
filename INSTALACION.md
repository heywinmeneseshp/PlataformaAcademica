# Guía de Instalación - Plataforma Académica

## 📋 Requisitos Previos

- **Node.js**: v18 o superior
- **npm**: v8 o superior  
- **Expo CLI**: Instalado globalmente
- **Smartphone**: Android (Expo Go) o iOS (Expo Go)

---

## 🚀 Pasos de Instalación

### 1. Navegar al Proyecto
```bash
cd "C:\Users\onides\OneDrive - Universidad del Magdalena\Proyecto Aplicacion Academica\PlataformaAcademica"
```

### 2. Instalar Dependencias
```bash
npm install
```

*Nota: Si hay errores de permisos en Windows PowerShell, ejecutar:*
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
npm install
```

### 3. Iniciar la Aplicación
```bash
npx expo start
```

---

## 📱 Ejecutar en Dispositivo Móvil

### Android
1. Instalar **Expo Go** desde Google Play Store
2. Escanear el código QR que aparece en la terminal/naeagador
3. La aplicación se cargará automáticamente

### iOS
1. Instalar **Expo Go** desde App Store
2. Escanear el código QR con la cámara
3. Abrir en Expo Go

---

## 🖥️ Ejecutar en Emulador/Simulador

### Android Emulator
```bash
npx expo start --android
```

### iOS Simulator (solo Mac)
```bash
npx expo start --ios
```

### Web Browser
```bash
npx expo start --web
```

---

## 🔧 Solución de Problemas

### Error: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error de permisos en Windows
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### El QR no funciona
- Verificar que el teléfono y la PC estén en la misma red WiFi
- Usar la opción "Tunnel" en el menú de Expo

---

## 📊 Estructura de Comandos

| Comando | Descripción |
|----------|-------------|
| `npx expo start` | Inicia el servidor de desarrollo |
| `npx expo start --clear` | Limpia caché y inicia |
| `npx expo install` | Instala dependencias faltantes |
| `npm audit fix` | Corrige vulnerabilidades |

---

## ✅ Verificación de Instalación

Después de ejecutar `npm install`, deberías ver:
```
added XXX packages in Xs
```

Al ejecutar `npx expo start`, deberías ver:
```
Metro waiting on exp://192.168.1.X:19000
QR code appears here
```

---

## 🎯 Prueba Rápida

1. Abrir la app en el teléfono
2. En la pantalla de **Onboarding**, deslizar 3 veces
3. En **Login**, seleccionar "Estudiante"
4. Presionar "Iniciar Sesión"
5. Ver el **Dashboard** con las opciones de tabs abajo

---

## 📞 Soporte

- **Email**: soporte@universidad.edu
- **Docs**: Ver `README.md` y `RESUMEN.md`
- **Issues**: Reportar en GitHub

---

**¡La aplicación está lista para usarse! 🎉**
