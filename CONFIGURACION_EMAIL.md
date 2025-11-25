# Configuración de Envío de Correos Electrónicos

Para que el sistema pueda enviar facturas por correo electrónico de forma funcional, necesita configurar EmailJS. Esta es una solución gratuita y fácil de usar que permite enviar correos directamente desde el navegador.

## ¿Por qué EmailJS?

- ✅ **Gratis**: Permite hasta 200 correos por mes en el plan gratuito
- ✅ **Fácil de configurar**: No requiere backend ni servidor
- ✅ **Seguro**: Las credenciales se mantienen en EmailJS
- ✅ **Funcional**: Los correos se envían realmente y llegan a la bandeja de entrada

## Pasos para Configurar EmailJS

### 1. Crear cuenta en EmailJS
1. Visite https://www.emailjs.com/
2. Haga clic en "Sign Up" para crear una cuenta gratuita
3. Complete el formulario de registro
4. Verifique su cuenta de correo electrónico (revisar bandeja de entrada y spam)

### 2. Crear un Servicio de Email
1. Una vez dentro del dashboard de EmailJS, vaya a la sección **"Email Services"**
2. Haga clic en **"Add New Service"**
3. Seleccione su proveedor de correo preferido:
   - **Gmail**: Requiere autenticación OAuth2
   - **Outlook**: Requiere autenticación OAuth2
   - **SendGrid**: Requiere API Key
   - **Otros**: Consulte la documentación de EmailJS
4. Siga las instrucciones paso a paso para conectar su cuenta
5. Una vez conectado, copie el **Service ID** (ejemplo: `service_abc123`)

**Nota**: Para Gmail, necesitará habilitar "Acceso de aplicaciones menos seguras" o usar OAuth2.

### 3. Crear una Plantilla de Email
1. Vaya a la sección **"Email Templates"**
2. Haga clic en **"Create New Template"**
3. Configure la plantilla con los siguientes campos:

   **Configuración básica:**
   - **Template Name**: `Factura de Servicio` (o el nombre que prefiera)
   - **Service**: Seleccione el servicio que creó en el paso anterior
   
   **Campos del correo:**
   - **To Email**: `{{to_email}}`
   - **To Name**: `{{to_name}}`
   - **Subject**: `{{subject}}`
   - **Content**: Use HTML para un formato profesional

   **Ejemplo de plantilla HTML completa:**
   ```html
   <!DOCTYPE html>
   <html>
   <head>
       <style>
           body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
           .container { max-width: 600px; margin: 0 auto; padding: 20px; }
           .header { background: #2563eb; color: white; padding: 20px; text-align: center; }
           .content { background: #f8fafc; padding: 20px; margin: 20px 0; }
           .footer { text-align: center; color: #64748b; font-size: 0.9rem; margin-top: 20px; }
           table { width: 100%; border-collapse: collapse; margin: 20px 0; }
           th, td { padding: 10px; border: 1px solid #e2e8f0; }
           th { background: #f1f5f9; }
       </style>
   </head>
   <body>
       <div class="container">
           <div class="header">
               <h1>Factura de Servicio</h1>
           </div>
           <div class="content">
               {{message}}
           </div>
           <div class="footer">
               <p>Gracias por confiar en nuestros servicios.</p>
               <p>Mesa de Servicio - Davinson</p>
           </div>
       </div>
   </body>
   </html>
   ```

4. Guarde la plantilla y copie el **Template ID** (ejemplo: `template_xyz789`)

### 4. Obtener Public Key
1. Vaya a **"Account"** en el menú superior
2. Seleccione **"General"**
3. En la sección "API Keys", copie su **Public Key** (ejemplo: `abc123xyz789`)

### 5. Configurar en el Código
1. Abra el archivo `emailService.js` en un editor de texto
2. Busque las constantes de configuración al inicio del archivo (alrededor de las líneas 7-10)
3. Busque las siguientes líneas:

```javascript
const EMAILJS_CONFIGURADO = false; // Cambiar a true después de configurar EmailJS
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY"; // Reemplazar con su Public Key
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID"; // Reemplazar con su Service ID
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID"; // Reemplazar con su Template ID
```

**Nota importante:** Este archivo (`emailService.js`) es el servicio centralizado de correos. Una vez configurado aquí, todos los correos del sistema funcionarán automáticamente (bienvenida, solicitudes, facturas, etc.).

4. Reemplace los valores con sus credenciales:

```javascript
const EMAILJS_CONFIGURADO = true; // Cambiar a true
const EMAILJS_PUBLIC_KEY = "abc123xyz789"; // Su Public Key
const EMAILJS_SERVICE_ID = "service_abc123"; // Su Service ID
const EMAILJS_TEMPLATE_ID = "template_xyz789"; // Su Template ID
```

### Ejemplo de Configuración Completa:

```javascript
const EMAILJS_CONFIGURADO = true;
const EMAILJS_PUBLIC_KEY = "user_abc123xyz789";
const EMAILJS_SERVICE_ID = "service_gmail";
const EMAILJS_TEMPLATE_ID = "template_factura";
```

## Verificar que Funciona

1. Complete una orden de servicio como técnico
2. Marque el servicio como completado
3. El sistema intentará enviar el correo automáticamente
4. Revise la bandeja de entrada del cliente (y spam si no aparece)
5. Si hay errores, revise la consola del navegador (F12) para ver mensajes de error

## Solución de Problemas

### El correo no se envía
- Verifique que `EMAILJS_CONFIGURADO` esté en `true`
- Verifique que las credenciales sean correctas
- Revise la consola del navegador para errores
- Asegúrese de que el servicio de email esté correctamente conectado en EmailJS

### El correo llega a spam
- Esto es normal en algunos casos
- Configure SPF y DKIM en su dominio si tiene uno
- Use un servicio de email profesional (SendGrid, Mailgun) para mejor deliverability

### Error de autenticación
- Para Gmail: Asegúrese de habilitar "Acceso de aplicaciones menos seguras" o use OAuth2
- Verifique que las credenciales del servicio sean correctas
- Revise la documentación de EmailJS para su proveedor específico

## Nota Importante

Si no configura EmailJS (`EMAILJS_CONFIGURADO = false`), el sistema:
- **NO enviará correos automáticamente**
- Mostrará mensajes en la consola del navegador (F12) con el contenido que se enviaría
- Para facturas, mostrará la factura en una ventana nueva del navegador como respaldo

El correo solo se enviará si EmailJS está correctamente configurado en `emailService.js`.

## Correos que se Envían Automáticamente

Una vez configurado EmailJS, el sistema enviará correos automáticamente para:

1. **Bienvenida** - Cuando un cliente se registra
2. **Solicitud Creada** - Cuando un cliente crea una solicitud de servicio
3. **Servicio Iniciado** - Cuando el técnico inicia un servicio
4. **Capacitaciones Programadas** - Cuando el técnico asigna fecha/hora/lugar a capacitaciones
5. **Factura Completada** - Cuando el técnico completa un servicio (incluye factura detallada)

Todos estos correos se envían desde el archivo `emailService.js` que está centralizado y es fácil de mantener.

## Alternativa: Usar un Backend

Si prefiere usar un backend propio (Node.js, PHP, Python, etc.) para enviar correos, puede modificar la función `enviarFacturaPorCorreo` en `tecnico.js` para hacer una llamada a su API en lugar de usar EmailJS. Esto le da más control pero requiere más configuración.

## Recursos

- Documentación oficial de EmailJS: https://www.emailjs.com/docs/
- Soporte de EmailJS: https://www.emailjs.com/support/
- Ejemplos de plantillas: https://www.emailjs.com/docs/examples/

