// ============================================
// SERVICIO DE ENVÍO DE CORREOS ELECTRÓNICOS
// ============================================

// Configuración de EmailJS
// IMPORTANTE: Configure estos valores según las instrucciones en CONFIGURACION_EMAIL.md
const EMAILJS_CONFIGURADO = true; // Cambiar a true después de configurar EmailJS
const EMAILJS_PUBLIC_KEY = "FpdkYuNnIIgsIm8Jj"; // Reemplazar con su Public Key
const EMAILJS_SERVICE_ID = "service_98tv0j9"; // Reemplazar con su Service ID
const EMAILJS_TEMPLATE_ID = "template_y47i2a7"; // Reemplazar con su Template ID

// Función centralizada para enviar correos
function enviarCorreo(destinatario, nombreDestinatario, asunto, contenidoHTML) {
    if (!destinatario || !destinatario.trim()) {
        console.warn('No se puede enviar correo: email no proporcionado');
        return Promise.resolve(false);
    }
    
    // Si EmailJS no está configurado, mostrar mensaje en consola
    if (!EMAILJS_CONFIGURADO || typeof emailjs === 'undefined') {
        console.log('EmailJS no configurado. Correo que se enviaría:');
        console.log('Destinatario:', destinatario);
        console.log('Asunto:', asunto);
        console.log('Contenido:', contenidoHTML);
        return Promise.resolve(false);
    }
    
    try {
        emailjs.init(EMAILJS_PUBLIC_KEY);
        
        const templateParams = {
            to_email: destinatario,
            to_name: nombreDestinatario || 'Cliente',
            subject: asunto,
            message: contenidoHTML
        };
        
        return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
            .then(function(response) {
                console.log('Correo enviado exitosamente', response.status, response.text);
                return true;
            }, function(error) {
                console.error('Error al enviar correo', error);
                return false;
            });
    } catch (error) {
        console.error('Error al enviar correo', error);
        return Promise.resolve(false);
    }
}

// ============================================
// PLANTILLAS DE CORREO
// ============================================

// Plantilla base HTML
function crearPlantillaBase(titulo, contenido, saludo = 'Hola') {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body { 
                    font-family: Arial, sans-serif; 
                    line-height: 1.6; 
                    color: #333; 
                    margin: 0; 
                    padding: 0; 
                    background-color: #f4f4f4;
                }
                .container { 
                    max-width: 600px; 
                    margin: 20px auto; 
                    background: white; 
                    border-radius: 10px; 
                    overflow: hidden;
                    box-shadow: 0 0 10px rgba(0,0,0,0.1);
                }
                .header { 
                    background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); 
                    color: white; 
                    padding: 30px 20px; 
                    text-align: center; 
                }
                .header h1 { 
                    margin: 0; 
                    font-size: 24px; 
                }
                .content { 
                    padding: 30px 20px; 
                }
                .footer { 
                    background: #f8fafc; 
                    padding: 20px; 
                    text-align: center; 
                    color: #64748b; 
                    font-size: 0.9rem; 
                    border-top: 1px solid #e2e8f0;
                }
                .button { 
                    display: inline-block; 
                    padding: 12px 30px; 
                    background: #2563eb; 
                    color: white; 
                    text-decoration: none; 
                    border-radius: 5px; 
                    margin: 20px 0; 
                }
                .info-box {
                    background: #eff6ff;
                    border-left: 4px solid #2563eb;
                    padding: 15px;
                    margin: 15px 0;
                    border-radius: 4px;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                }
                th, td {
                    padding: 10px;
                    border: 1px solid #e2e8f0;
                    text-align: left;
                }
                th {
                    background: #f8fafc;
                    font-weight: bold;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>${titulo}</h1>
                </div>
                <div class="content">
                    <p>${saludo},</p>
                    ${contenido}
                </div>
                <div class="footer">
                    <p><strong>Mesa de Servicio - Davinson</strong></p>
                    <p>Servicios Técnicos Profesionales</p>
                    <p>Email: davinson.ms@sena.edu.co</p>
                    <p style="margin-top: 15px; font-size: 0.85rem;">
                        Este es un correo automático, por favor no responda a este mensaje.
                    </p>
                </div>
            </div>
        </body>
        </html>
    `;
}

// 1. Correo de bienvenida al registrarse
function correoBienvenida(cliente) {
    const contenido = `
        <p>¡Bienvenido a nuestra Mesa de Servicio!</p>
        <p>Nos complace informarle que su cuenta ha sido creada exitosamente.</p>
        
        <div class="info-box">
            <h3 style="margin-top: 0;">Información de su cuenta:</h3>
            <p><strong>Nombre:</strong> ${cliente.nombre_completo}</p>
            <p><strong>Cédula:</strong> ${cliente.cedula}</p>
            <p><strong>Email:</strong> ${cliente.email}</p>
            ${cliente.telefono ? `<p><strong>Teléfono:</strong> ${cliente.telefono}</p>` : ''}
        </div>
        
        <p>Ahora puede:</p>
        <ul>
            <li>Solicitar servicios técnicos</li>
            <li>Registrar sus equipos</li>
            <li>Ver el estado de sus solicitudes</li>
            <li>Descargar facturas y tickets</li>
        </ul>
        
        <p>Si tiene alguna pregunta o necesita asistencia, no dude en contactarnos.</p>
        <p>¡Esperamos poder ayudarle con sus necesidades técnicas!</p>
    `;
    
    return crearPlantillaBase(
        '¡Bienvenido a Mesa de Servicio!',
        contenido,
        `Hola ${cliente.nombre}`
    );
}

// 2. Correo cuando cliente crea una solicitud
function correoSolicitudCreada(orden, cliente, tecnico) {
    const servicios = obtenerServicios();
    let serviciosLista = '';
    
    if (orden.servicios && orden.servicios.length > 0) {
        orden.servicios.forEach(servId => {
            const servicio = servicios.find(s => s.id === servId);
            if (servicio) {
                let detalle = servicio.nombre;
                if (servicio.categoria === 'capacitaciones' && orden.horas_capacitaciones && orden.horas_capacitaciones[servId]) {
                    detalle += ` (${orden.horas_capacitaciones[servId]} hora${orden.horas_capacitaciones[servId] > 1 ? 's' : ''})`;
                }
                serviciosLista += `<li>${detalle}</li>`;
            }
        });
    }
    
    const contenido = `
        <p>Su solicitud de servicio ha sido recibida exitosamente.</p>
        
        <div class="info-box">
            <h3 style="margin-top: 0;">Detalles de su solicitud:</h3>
            <p><strong>Número de Orden:</strong> ${orden.numero_orden}</p>
            <p><strong>Fecha de Solicitud:</strong> ${formatearFecha(orden.fecha_creacion)}</p>
            <p><strong>Técnico Asignado:</strong> ${tecnico ? `${tecnico.nombre} ${tecnico.apellido}` : 'Pendiente de asignación'}</p>
            ${orden.equipo ? `<p><strong>Equipo:</strong> ${orden.equipo}</p>` : ''}
            <p><strong>Total:</strong> $${formatearPrecio(orden.total)}</p>
        </div>
        
        <h3>Servicios solicitados:</h3>
        <ul>
            ${serviciosLista || '<li>No se especificaron servicios</li>'}
        </ul>
        
        ${orden.abono_capacitaciones > 0 ? `
            <div class="info-box" style="background: #fef3c7; border-left-color: #f59e0b;">
                <p><strong>Abono de Capacitaciones:</strong> $${formatearPrecio(orden.abono_capacitaciones)}</p>
                <p style="font-size: 0.9rem; margin: 5px 0 0 0;">Este abono es requerido para reservar su lugar en las capacitaciones.</p>
            </div>
        ` : ''}
        
        ${orden.observaciones ? `
            <div class="info-box">
                <p><strong>Observaciones:</strong></p>
                <p>${orden.observaciones}</p>
            </div>
        ` : ''}
        
        <p>Le notificaremos cuando el técnico inicie su servicio y cuando esté completado.</p>
        <p>Puede ver el estado de su solicitud ingresando a su panel de cliente.</p>
    `;
    
    return crearPlantillaBase(
        'Solicitud de Servicio Recibida',
        contenido,
        `Estimado/a ${cliente.nombre}`
    );
}

// 3. Correo cuando técnico inicia servicio
function correoServicioIniciado(orden, cliente, tecnico) {
    const contenido = `
        <p>Nos complace informarle que el técnico ha iniciado el trabajo en su solicitud.</p>
        
        <div class="info-box">
            <h3 style="margin-top: 0;">Información del servicio:</h3>
            <p><strong>Número de Orden:</strong> ${orden.numero_orden}</p>
            <p><strong>Técnico:</strong> ${tecnico ? `${tecnico.nombre} ${tecnico.apellido}` : 'N/A'}</p>
            <p><strong>Fecha de Inicio:</strong> ${formatearFecha(orden.fecha_inicio)}</p>
            <p><strong>Tiempo Estimado:</strong> ${orden.dias_entrega} día${orden.dias_entrega > 1 ? 's' : ''}</p>
        </div>
        
        <p>El técnico trabajará en su equipo y le notificaremos cuando el servicio esté completado.</p>
        <p>Si tiene alguna pregunta, puede contactarnos en cualquier momento.</p>
    `;
    
    return crearPlantillaBase(
        'Servicio Iniciado',
        contenido,
        `Estimado/a ${cliente.nombre}`
    );
}

// 4. Correo cuando técnico asigna fecha/hora/lugar a capacitaciones
function correoCapacitacionesAsignadas(orden, cliente, tecnico) {
    const servicios = obtenerServicios();
    let capacitacionesInfo = '';
    
    if (orden.capacitaciones_info && orden.capacitaciones_info.length > 0) {
        orden.capacitaciones_info.forEach(cap => {
            capacitacionesInfo += `
                <div class="info-box" style="margin: 15px 0;">
                    <h4 style="margin-top: 0; color: #2563eb;">${cap.nombre}</h4>
                    <p><strong>📅 Fecha:</strong> ${cap.fecha}</p>
                    <p><strong>🕐 Hora:</strong> ${cap.hora}</p>
                    <p><strong>📍 Lugar:</strong> ${cap.lugar}</p>
                </div>
            `;
        });
    }
    
    const contenido = `
        <p>¡Excelente noticia! El técnico ha asignado la fecha, hora y lugar para sus capacitaciones.</p>
        
        <div class="info-box">
            <h3 style="margin-top: 0;">Información de la orden:</h3>
            <p><strong>Número de Orden:</strong> ${orden.numero_orden}</p>
            <p><strong>Técnico:</strong> ${tecnico ? `${tecnico.nombre} ${tecnico.apellido}` : 'N/A'}</p>
        </div>
        
        <h3>Detalles de las Capacitaciones:</h3>
        ${capacitacionesInfo}
        
        <div class="info-box" style="background: #fef3c7; border-left-color: #f59e0b;">
            <p><strong>⚠️ Importante:</strong></p>
            <p>Por favor, asegúrese de estar presente en la fecha y hora asignadas. Si necesita cambiar la fecha, contacte al técnico con anticipación.</p>
        </div>
        
        <p>Esperamos que disfrute de sus capacitaciones y que sean de gran utilidad para usted.</p>
    `;
    
    return crearPlantillaBase(
        'Capacitaciones Programadas',
        contenido,
        `Estimado/a ${cliente.nombre}`
    );
}

// 5. Correo de factura cuando servicio está completado (mejorado)
function correoFacturaCompletada(orden, cliente, tecnico) {
    const servicios = obtenerServicios();
    let serviciosHTML = '';
    
    if (orden.servicios && orden.servicios.length > 0) {
        orden.servicios.forEach(servId => {
            const servicio = servicios.find(s => s.id === servId);
            if (servicio) {
                let precio = servicio.precio;
                if (servicio.categoria === 'capacitaciones' && orden.horas_capacitaciones && orden.horas_capacitaciones[servId]) {
                    precio = servicio.precio * orden.horas_capacitaciones[servId];
                    serviciosHTML += `<tr><td>${servicio.nombre} (${orden.horas_capacitaciones[servId]} horas)</td><td style="text-align: right;">$${formatearPrecio(precio)}</td></tr>`;
                } else {
                    serviciosHTML += `<tr><td>${servicio.nombre}</td><td style="text-align: right;">$${formatearPrecio(precio)}</td></tr>`;
                }
            }
        });
    }
    
    let capacitacionesInfo = '';
    if (orden.capacitaciones_info && orden.capacitaciones_info.length > 0) {
        capacitacionesInfo = `
            <h3 style="color: #2563eb; margin-top: 30px;">Información de Capacitaciones</h3>
            ${orden.capacitaciones_info.map(cap => `
                <div class="info-box" style="margin: 15px 0;">
                    <h4 style="margin-top: 0;">${cap.nombre}</h4>
                    <p><strong>Fecha:</strong> ${cap.fecha}</p>
                    <p><strong>Hora:</strong> ${cap.hora}</p>
                    <p><strong>Lugar:</strong> ${cap.lugar}</p>
                </div>
            `).join('')}
        `;
    }
    
    const contenido = `
        <p>Su servicio ha sido completado exitosamente. Adjuntamos la factura detallada.</p>
        
        <div class="info-box">
            <h3 style="margin-top: 0;">Información de la Orden</h3>
            <p><strong>Número de Orden:</strong> ${orden.numero_orden}</p>
            <p><strong>Fecha de Completado:</strong> ${formatearFecha(orden.fecha_finalizacion)}</p>
            <p><strong>Técnico:</strong> ${tecnico ? `${tecnico.nombre} ${tecnico.apellido}` : 'N/A'}</p>
        </div>
        
        ${orden.equipo ? `
            <div class="info-box">
                <p><strong>Equipo:</strong> ${orden.equipo}</p>
            </div>
        ` : ''}
        
        <h3 style="color: #2563eb; margin-top: 30px;">Servicios Realizados</h3>
        <table>
            <thead>
                <tr>
                    <th>Servicio</th>
                    <th style="text-align: right;">Precio</th>
                </tr>
            </thead>
            <tbody>
                ${serviciosHTML}
                <tr style="font-weight: bold; background: #f8fafc;">
                    <td>TOTAL</td>
                    <td style="text-align: right;">$${formatearPrecio(orden.total)}</td>
                </tr>
            </tbody>
        </table>
        
        ${capacitacionesInfo}
        
        ${orden.texto_tecnico ? `
            <h3 style="color: #2563eb; margin-top: 30px;">Información del Técnico</h3>
            <div class="info-box">
                <p><strong>Errores encontrados y piezas cambiadas:</strong></p>
                <p style="white-space: pre-wrap;">${orden.texto_tecnico}</p>
            </div>
        ` : ''}
        
        ${orden.observaciones ? `
            <h3 style="color: #2563eb; margin-top: 30px;">Observaciones</h3>
            <div class="info-box">
                <p>${orden.observaciones}</p>
            </div>
        ` : ''}
        
        <p style="margin-top: 30px;">Puede descargar el ticket PDF desde su panel de cliente.</p>
        <p>¡Gracias por confiar en nuestros servicios!</p>
    `;
    
    return crearPlantillaBase(
        `Factura de Servicio - ${orden.numero_orden}`,
        contenido,
        `Estimado/a ${cliente.nombre}`
    );
}

// Funciones auxiliares
function formatearPrecio(precio) {
    return new Intl.NumberFormat('es-CO', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(precio);
}

function formatearFecha(fecha) {
    if (!fecha) return '-';
    const d = new Date(fecha);
    return d.toLocaleDateString('es-CO', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

