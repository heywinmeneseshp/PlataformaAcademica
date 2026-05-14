# Script de Instalación para Windows PowerShell
# Ejecutar: .\install.ps1

Write-Host "=== Plataforma Académica - Instalación ===" -ForegroundColor Cyan
Write-Host ""

# Paso 1: Verificar Node.js
Write-Host "1. Verificando Node.js..." -ForegroundColor Yellow
node --version
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Node.js no está instalado. Instálalo desde https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Paso 2: Habilitar scripts
Write-Host "2. Habilitando ejecución de scripts..." -ForegroundColor Yellow
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser -Force

# Paso 3: Ir a la carpeta
Write-Host "3. Navegando al directorio..." -ForegroundColor Yellow
cd "C:\Users\onides\OneDrive - Universidad del Magdalena\Proyecto Aplicacion Academica\PlataformaAcademica"

# Paso 4: Instalar dependencias base
Write-Host "4. Instalando dependencias base (esto puede tardar unos minutos)..." -ForegroundColor Yellow
npm install

# Paso 5: Instalar dependencias offline
Write-Host "5. Instalando @react-native-async-storage..." -ForegroundColor Yellow
npm install @react-native-async-storage/async-storage

Write-Host "6. Instalando @react-native-community/netinfo..." -ForegroundColor Yellow
npm install @react-native-community/netinfo

# Paso 6: Instalar con Expo CLI
Write-Host "7. Instalando dependencias Expo..." -ForegroundColor Yellow
npx expo install @react-native-async-storage/async-storage
npx expo install @react-native-community/netinfo

Write-Host ""
Write-Host "=== Instalación Completada ===" -ForegroundColor Green
Write-Host "Para iniciar la app, ejecuta:" -ForegroundColor Cyan
Write-Host "npx expo start" -ForegroundColor White
Write-Host ""
Write-Host "Luego escanea el código QR con Expo Go en tu celular" -ForegroundColor Cyan
