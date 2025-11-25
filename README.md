# 🛠️ Mesa de Servicio - Sistema Completo HTML/CSS/JS

Sistema profesional de gestión de servicios técnicos desarrollado **solo con HTML, CSS y JavaScript**. Sin necesidad de servidor, PHP ni base de datos.

## ✨ Características

- ✅ **Solo HTML, CSS y JavaScript** - No requiere servidor
- ✅ **Almacenamiento en localStorage** - Los datos se guardan en el navegador
- ✅ **Sistema de login** con roles (Admin, Técnico, Cliente)
- ✅ **Un técnico = Un servicio activo** - Cada técnico solo puede tener un servicio a la vez
- ✅ **Interfaz moderna y responsive**
- ✅ **Página principal** con información de la empresa y servicios

## 🔑 Credenciales de Acceso

### Administrador
- **Email:** `davinson.ms@sena.edu.co`
- **Contraseña:** `123456789`

## 🚀 Cómo Usar

### Opción 1: Abrir Directamente (Más Fácil)

1. **Abre** el archivo `index.html` en tu navegador
2. Haz clic en **"Acceder al Sistema"**
3. Inicia sesión con las credenciales del administrador

### Opción 2: Servidor Local (Recomendado)

1. **Abre** una terminal en la carpeta del proyecto
2. **Ejecuta:** `python -m http.server 8000` (o cualquier servidor simple)
3. **Abre:** `http://localhost:8000/index.html`

## 📋 Funcionalidades

### Administrador
- Ver dashboard con estadísticas
- Agregar y gestionar técnicos
- Ver todos los clientes
- Ver todas las órdenes de servicio

### Técnico
- Ver su servicio actual (si tiene uno)
- Iniciar servicio
- Completar servicio
- Ver historial de servicios

### Cliente
- Solicitar servicios técnicos
- Ver sus solicitudes
- Ver servicios disponibles con precios
- Solo puede asignar a técnicos disponibles (sin servicio activo)

## 🎯 Regla Importante

**Cada técnico solo puede tener UN servicio activo a la vez:**
- Si un técnico tiene un servicio "Pendiente" o "En Proceso", NO puede aceptar otro
- Solo cuando completa o cancela un servicio, puede aceptar uno nuevo
- Los clientes solo ven técnicos disponibles al solicitar un servicio

## 📁 Estructura de Archivos

```
mesaServisio/
├── index.html          # Página principal (landing)
├── login.html          # Login y registro
├── admin.html          # Panel administrador
├── tecnico.html        # Panel técnico
├── cliente.html        # Panel cliente
├── data.js             # Sistema de datos (localStorage)
├── auth.js             # Autenticación
├── admin.js            # Lógica administrador
├── tecnico.js          # Lógica técnico
├── cliente.js          # Lógica cliente
├── styles.css          # Estilos profesionales
└── README.md           # Este archivo
```

## 💾 Almacenamiento de Datos

Todos los datos se guardan en **localStorage** del navegador:
- Usuarios (admin, técnicos, clientes)
- Técnicos
- Clientes
- Órdenes de servicio
- Servicios disponibles

**Nota:** Los datos se mantienen hasta que se limpie el caché del navegador.

## 🎨 Servicios Disponibles

- Correctivo: $90.000
- Preventivo: $65.000
- Instalación de aplicación: $20.000
- Instalación y activación de Office: $30.000
- Instalación de sistema operativo: $80.000
- Verificación de controladores: $20.000
- Formateo: $25.000
- Capacitación de manejo hoja de cálculo: $20.000
- Manejo de equipo: $25.000
- Capacitación de Office: $35.000
- Optimización del sistema: $35.000
- Actualización hardware de equipo: Variable
- Capacitación de manejo de Word: $15.000

## 🔄 Flujo del Sistema

1. **Cliente se registra** → Crea cuenta
2. **Cliente solicita servicio** → Selecciona técnico disponible y servicios
3. **Técnico ve su servicio** → Lo inicia y luego lo completa
4. **Técnico queda disponible** → Puede aceptar otro servicio
5. **Administrador gestiona** → Ve todo, agrega técnicos, etc.

## ⚠️ Importante

- **No requiere servidor** - Funciona directamente desde el navegador
- **Los datos se guardan localmente** - En localStorage
- **Cada técnico solo puede tener un servicio activo**
- **Los técnicos ocupados no aparecen** en la lista de disponibles

## 🎯 Ventajas

- ✅ No necesita instalación de servidor
- ✅ Funciona offline
- ✅ Rápido y ligero
- ✅ Fácil de usar
- ✅ Interfaz moderna

---

**Desarrollado para gestión profesional de servicios técnicos**
