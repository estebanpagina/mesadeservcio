// ============================================
// PANEL DEL TÉCNICO
// ============================================

let tecnicoActual = null;

// Verificar sesión
function verificarSesion() {
    const usuario = sessionStorage.getItem('usuario');
    if (!usuario) {
        window.location.href = 'login.html';
        return;
    }
    
    const userData = JSON.parse(usuario);
    if (userData.rol !== 'tecnico') {
        window.location.href = 'login.html';
        return;
    }
    
    tecnicoActual = obtenerTecnicos().find(t => t.cedula === userData.cedula);
    if (!tecnicoActual) {
        mostrarToast('Técnico no encontrado', 'error');
        cerrarSesion();
        return;
    }
    
    document.getElementById('usuarioNombre').textContent = `Bienvenido, ${tecnicoActual.nombre} ${tecnicoActual.apellido}`;
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    verificarSesion();
    inicializarTabs();
    cargarServicioActual();
    cargarHistorial();
});

// Navegación
function inicializarTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Verificar si tiene capacitaciones
function tieneCapacitaciones(orden) {
    if (!orden.servicios || orden.servicios.length === 0) return false;
    const servicios = obtenerServicios();
    return orden.servicios.some(servId => {
        const servicio = servicios.find(s => s.id === servId);
        return servicio && servicio.categoria === 'capacitaciones';
    });
}

// Generar formulario de capacitaciones
function generarFormularioCapacitaciones(orden, servicios) {
    let html = '';
    orden.servicios.forEach(servId => {
        const servicio = servicios.find(s => s.id === servId);
        if (servicio && servicio.categoria === 'capacitaciones') {
            const horas = orden.horas_capacitaciones && orden.horas_capacitaciones[servId] ? orden.horas_capacitaciones[servId] : 1;
            const capInfo = orden.capacitaciones_info && orden.capacitaciones_info.find(c => c.servicio_id === servId);
            html += `
                <div style="margin-bottom: 20px; padding: 15px; background: white; border-radius: 8px; border: 1px solid var(--border-color);">
                    <h5 style="margin-bottom: 10px; color: var(--text-primary);">${servicio.nombre} (${horas} hora${horas > 1 ? 's' : ''})</h5>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-weight: 600;">Fecha *</label>
                            <input type="date" 
                                   id="fecha_cap_${servId}" 
                                   value="${capInfo ? capInfo.fecha : ''}"
                                   required
                                   style="width: 100%; padding: 8px; border: 1px solid var(--border-color); border-radius: var(--radius);">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-weight: 600;">Hora *</label>
                            <input type="time" 
                                   id="hora_cap_${servId}" 
                                   value="${capInfo ? capInfo.hora : ''}"
                                   required
                                   style="width: 100%; padding: 8px; border: 1px solid var(--border-color); border-radius: var(--radius);">
                        </div>
                        <div style="grid-column: 1 / -1;">
                            <label style="display: block; margin-bottom: 5px; font-weight: 600;">Lugar *</label>
                            <input type="text" 
                                   id="lugar_cap_${servId}" 
                                   value="${capInfo ? capInfo.lugar : ''}"
                                   placeholder="Ej: Oficina principal, Sala de capacitación, etc."
                                   required
                                   style="width: 100%; padding: 8px; border: 1px solid var(--border-color); border-radius: var(--radius);">
                        </div>
                    </div>
                </div>
            `;
        }
    });
    return html;
}

// Cargar servicio actual
function cargarServicioActual() {
    const servicioActivo = obtenerServicioActivoTecnico(tecnicoActual.id);
    const container = document.getElementById('servicioActual');
    
    if (!servicioActivo) {
        container.innerHTML = `
            <div class="cliente-card">
                <div class="empty-state">
                    <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--success-color); margin-bottom: 20px;"></i>
                    <h3 style="color: var(--text-primary); margin-bottom: 10px;">No tienes servicios activos</h3>
                    <p style="color: var(--text-secondary);">Estás disponible para aceptar un nuevo servicio</p>
                </div>
            </div>
        `;
        return;
    }
    
    const cliente = obtenerClientes().find(c => c.id === servicioActivo.cliente_id);
    const servicios = obtenerServicios();
    
    let serviciosHTML = '';
    if (servicioActivo.servicios && servicioActivo.servicios.length > 0) {
        servicioActivo.servicios.forEach(servId => {
            const servicio = servicios.find(s => s.id === servId);
            if (servicio) {
                serviciosHTML += `<span class="servicio-tag">${servicio.nombre}</span>`;
            }
        });
    }
    
    const estadoClass = servicioActivo.estado.toLowerCase().replace(' ', '-');
    
    container.innerHTML = `
        <div class="cliente-card">
            <div class="cliente-header">
                <div class="cliente-info">
                    <h3>Orden #${servicioActivo.numero_orden}</h3>
                    <p>Cliente: ${cliente ? cliente.nombre_completo : 'N/A'}</p>
                </div>
                <div>
                    <span class="badge badge-${estadoClass}">${servicioActivo.estado}</span>
                </div>
            </div>
            <div class="orden-detalles">
                <div class="orden-detalle-item">
                    <strong>Cliente:</strong> ${cliente ? cliente.nombre_completo : 'N/A'}
                </div>
                <div class="orden-detalle-item">
                    <strong>Teléfono:</strong> ${cliente ? cliente.telefono || 'N/A' : 'N/A'}
                </div>
                <div class="orden-detalle-item">
                    <strong>Ciudad:</strong> ${cliente ? cliente.ciudad || 'N/A' : 'N/A'}
                </div>
                <div class="orden-detalle-item">
                    <strong>Fecha:</strong> ${formatearFecha(servicioActivo.fecha_creacion)}
                </div>
                <div class="orden-detalle-item">
                    <strong>Total:</strong> $${formatearPrecio(servicioActivo.total)}
                </div>
            </div>
            ${serviciosHTML ? `
                <div class="orden-servicios">
                    <h4>Servicios a realizar:</h4>
                    <div class="servicios-list">${serviciosHTML}</div>
                </div>
            ` : ''}
            ${servicioActivo.observaciones ? `
                <div class="orden-servicios">
                    <h4>Observaciones:</h4>
                    <p>${servicioActivo.observaciones}</p>
                </div>
            ` : ''}
            ${servicioActivo.equipo ? `
                <div class="orden-servicios">
                    <h4>Equipo:</h4>
                    <p>${servicioActivo.equipo}</p>
                </div>
            ` : ''}
            ${servicioActivo.estado === 'Pendiente' ? `
                <div class="form-group" style="margin-top: 20px; padding: 20px; background: #f8fafc; border-radius: 8px;">
                    <label for="diasEntrega"><i class="fas fa-calendar-alt"></i> ¿En cuántos días tendrá listo el equipo? *</label>
                    <input type="number" id="diasEntrega" min="1" value="${servicioActivo.dias_entrega || 1}" style="width: 100px; padding: 8px; margin-top: 8px; border: 1px solid var(--border-color); border-radius: var(--radius);">
                    <small style="color: var(--text-secondary); margin-top: 5px; display: block;">
                        Indique el número de días estimados para completar el servicio
                    </small>
                </div>
                ${tieneCapacitaciones(servicioActivo) ? `
                    <div class="form-group" style="margin-top: 20px; padding: 20px; background: #eff6ff; border-radius: 8px; border-left: 4px solid var(--primary-color);">
                        <h4 style="color: var(--primary-color); margin-bottom: 15px;">
                            <i class="fas fa-graduation-cap"></i> Asignar Fecha, Hora y Lugar para Capacitaciones *
                        </h4>
                        <div id="capacitacionesForm">
                            ${generarFormularioCapacitaciones(servicioActivo, servicios)}
                        </div>
                    </div>
                ` : ''}
            ` : ''}
            ${servicioActivo.capacitaciones_info && servicioActivo.capacitaciones_info.length > 0 ? `
                <div class="orden-servicios" style="margin-top: 15px;">
                    <h4><i class="fas fa-graduation-cap"></i> Información de Capacitaciones:</h4>
                    ${servicioActivo.capacitaciones_info.map(cap => `
                        <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-top: 10px;">
                            <strong>${cap.nombre}</strong><br>
                            <i class="fas fa-calendar"></i> Fecha: ${cap.fecha}<br>
                            <i class="fas fa-clock"></i> Hora: ${cap.hora}<br>
                            <i class="fas fa-map-marker-alt"></i> Lugar: ${cap.lugar}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            ${servicioActivo.estado === 'En Proceso' ? `
                <div class="form-group" style="margin-top: 20px; padding: 20px; background: #f8fafc; border-radius: 8px;">
                    <label for="textoTecnico"><i class="fas fa-clipboard-list"></i> Errores encontrados y piezas cambiadas *</label>
                    <textarea id="textoTecnico" rows="6" 
                              placeholder="Describa los errores encontrados, piezas cambiadas, reparaciones realizadas, etc..."
                              style="width: 100%; padding: 10px; margin-top: 8px; border: 1px solid var(--border-color); border-radius: var(--radius); font-family: inherit; resize: vertical;">${servicioActivo.texto_tecnico || ''}</textarea>
                    <small style="color: var(--text-secondary); margin-top: 5px; display: block;">
                        Esta información se incluirá en la factura que se enviará al cliente por correo
                    </small>
                </div>
            ` : ''}
            <div class="orden-acciones">
                ${servicioActivo.estado === 'Pendiente' ? `
                    <button class="btn btn-success" onclick="iniciarServicio(${servicioActivo.id})">
                        <i class="fas fa-play"></i> Iniciar Servicio
                    </button>
                ` : ''}
                ${servicioActivo.estado === 'En Proceso' ? `
                    <button class="btn btn-primary" onclick="completarServicio(${servicioActivo.id})">
                        <i class="fas fa-check"></i> Marcar como Completado
                    </button>
                ` : ''}
            </div>
        </div>
    `;
}

// Iniciar servicio
function iniciarServicio(ordenId) {
    const diasEntrega = document.getElementById('diasEntrega');
    if (!diasEntrega || !diasEntrega.value || parseInt(diasEntrega.value) < 1) {
        mostrarToast('Debe indicar en cuántos días tendrá listo el equipo', 'error');
        return;
    }
    
    const ordenes = obtenerOrdenes();
    const orden = ordenes.find(o => o.id === ordenId);
    if (!orden) return;
    
    // Verificar y guardar información de capacitaciones si las hay
    if (tieneCapacitaciones(orden)) {
        const servicios = obtenerServicios();
        const capacitacionesInfo = [];
        let hayErrores = false;
        
        orden.servicios.forEach(servId => {
            const servicio = servicios.find(s => s.id === servId);
            if (servicio && servicio.categoria === 'capacitaciones') {
                const fecha = document.getElementById(`fecha_cap_${servId}`)?.value;
                const hora = document.getElementById(`hora_cap_${servId}`)?.value;
                const lugar = document.getElementById(`lugar_cap_${servId}`)?.value;
                
                if (!fecha || !hora || !lugar || lugar.trim() === '') {
                    hayErrores = true;
                    mostrarToast(`Debe completar fecha, hora y lugar para la capacitación: ${servicio.nombre}`, 'error');
                    return;
                }
                
                capacitacionesInfo.push({
                    servicio_id: servId,
                    nombre: servicio.nombre,
                    fecha: fecha,
                    hora: hora,
                    lugar: lugar.trim()
                });
            }
        });
        
        if (hayErrores) {
            return;
        }
        
        orden.capacitaciones_info = capacitacionesInfo;
    }
    
    if (confirm('¿Deseas iniciar este servicio?')) {
        orden.estado = 'En Proceso';
        orden.fecha_inicio = new Date().toISOString();
        orden.dias_entrega = parseInt(diasEntrega.value);
        guardarOrdenes(ordenes);
        
        // Enviar correo al cliente
        const cliente = obtenerClientes().find(c => c.id === orden.cliente_id);
        if (cliente && typeof enviarCorreo !== 'undefined') {
            const correoHTML = correoServicioIniciado(orden, cliente, tecnicoActual);
            enviarCorreo(cliente.email, cliente.nombre_completo, `Servicio Iniciado - ${orden.numero_orden}`, correoHTML)
                .then(enviado => {
                    if (enviado) {
                        console.log('Correo de servicio iniciado enviado');
                    }
                });
            
            // Si hay capacitaciones, enviar correo con información
            if (orden.capacitaciones_info && orden.capacitaciones_info.length > 0) {
                setTimeout(() => {
                    const correoCapHTML = correoCapacitacionesAsignadas(orden, cliente, tecnicoActual);
                    enviarCorreo(cliente.email, cliente.nombre_completo, `Capacitaciones Programadas - ${orden.numero_orden}`, correoCapHTML)
                        .then(enviado => {
                            if (enviado) {
                                console.log('Correo de capacitaciones asignadas enviado');
                            }
                        });
                }, 1000);
            }
        }
        
        mostrarToast('Servicio iniciado correctamente', 'success');
        cargarServicioActual();
    }
}

// Completar servicio
function completarServicio(ordenId) {
    const textoTecnico = document.getElementById('textoTecnico');
    if (!textoTecnico || !textoTecnico.value.trim()) {
        mostrarToast('Debe escribir los errores encontrados y piezas cambiadas', 'error');
        return;
    }
    
    if (confirm('¿Deseas marcar este servicio como completado? Se enviará la factura por correo al cliente.')) {
        const ordenes = obtenerOrdenes();
        const orden = ordenes.find(o => o.id === ordenId);
        if (orden) {
            orden.estado = 'Completada';
            orden.fecha_finalizacion = new Date().toISOString();
            orden.texto_tecnico = textoTecnico.value.trim();
            guardarOrdenes(ordenes);
            
            // Enviar factura por correo (usando el nuevo servicio)
            const cliente = obtenerClientes().find(c => c.id === orden.cliente_id);
            if (cliente && typeof enviarCorreo !== 'undefined') {
                const correoHTML = correoFacturaCompletada(orden, cliente, tecnicoActual);
                enviarCorreo(cliente.email, cliente.nombre_completo, `Factura de Servicio - ${orden.numero_orden}`, correoHTML)
                    .then(enviado => {
                        if (enviado) {
                            console.log('Correo de factura enviado');
                            mostrarToast('Factura enviada por correo exitosamente', 'success');
                        } else {
                            // Fallback: mostrar factura en ventana
                            mostrarFacturaEnVentana(orden, correoHTML);
                        }
                    });
            } else {
                // Fallback: usar función antigua
                enviarFacturaPorCorreo(orden);
            }
            
            mostrarToast('Servicio completado correctamente', 'success');
            setTimeout(() => {
                cargarServicioActual();
                cargarHistorial();
            }, 500);
        }
    }
}

// Cargar historial
function cargarHistorial() {
    const ordenes = obtenerOrdenes()
        .filter(o => o.tecnico_id === tecnicoActual.id)
        .sort((a, b) => new Date(b.fecha_creacion) - new Date(a.fecha_creacion));
    
    const clientes = obtenerClientes();
    const servicios = obtenerServicios();
    const container = document.getElementById('historialServicios');
    container.innerHTML = '';
    
    if (ordenes.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-history"></i><p>No hay historial de servicios</p></div>';
        return;
    }
    
    ordenes.forEach(orden => {
        const cliente = clientes.find(c => c.id === orden.cliente_id);
        const estadoClass = orden.estado.toLowerCase().replace(' ', '-');
        
        let serviciosHTML = '';
        if (orden.servicios && orden.servicios.length > 0) {
            orden.servicios.forEach(servId => {
                const servicio = servicios.find(s => s.id === servId);
                if (servicio) {
                    serviciosHTML += `<span class="servicio-tag">${servicio.nombre}</span>`;
                }
            });
        }
        
        const card = document.createElement('div');
        card.className = 'cliente-card';
        card.innerHTML = `
            <div class="cliente-header">
                <div class="cliente-info">
                    <h3>Orden #${orden.numero_orden}</h3>
                    <p>Cliente: ${cliente ? cliente.nombre_completo : 'N/A'}</p>
                </div>
                <div>
                    <span class="badge badge-${estadoClass}">${orden.estado}</span>
                </div>
            </div>
            <div class="orden-detalles">
                <div class="orden-detalle-item">
                    <strong>Fecha:</strong> ${formatearFecha(orden.fecha_creacion)}
                </div>
                <div class="orden-detalle-item">
                    <strong>Total:</strong> $${formatearPrecio(orden.total)}
                </div>
                ${orden.fecha_finalizacion ? `
                    <div class="orden-detalle-item">
                        <strong>Completado:</strong> ${formatearFecha(orden.fecha_finalizacion)}
                    </div>
                ` : ''}
            </div>
            ${serviciosHTML ? `
                <div class="orden-servicios">
                    <h4>Servicios realizados:</h4>
                    <div class="servicios-list">${serviciosHTML}</div>
                </div>
            ` : ''}
        `;
        container.appendChild(card);
    });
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

function mostrarToast(mensaje, tipo = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = mensaje;
    toast.className = `toast ${tipo} show`;
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Función de respaldo para mostrar factura en ventana (si no se puede enviar por correo)
function mostrarFacturaEnVentana(orden, textoFactura) {
    const cliente = obtenerClientes().find(c => c.id === orden.cliente_id);
    const ventana = window.open('', '_blank');
    ventana.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Factura ${orden.numero_orden}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto; }
                h2 { color: #2563eb; }
                h3 { color: #1e293b; margin-top: 20px; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { padding: 10px; border: 1px solid #e2e8f0; }
                th { background: #f8fafc; }
            </style>
        </head>
        <body>
            ${textoFactura}
            <p style="margin-top: 30px; color: #64748b;">
                <strong>Nota:</strong> Esta factura también debería haberse enviado por correo a ${cliente?.email || 'N/A'}
            </p>
        </body>
        </html>
    `);
    ventana.document.close();
}
