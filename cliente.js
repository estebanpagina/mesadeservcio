// ============================================
// PANEL DEL CLIENTE
// ============================================

let clienteActual = null;

// Verificar sesión
function verificarSesion() {
    const usuario = sessionStorage.getItem('usuario');
    if (!usuario) {
        window.location.href = 'login.html';
        return;
    }
    
    const userData = JSON.parse(usuario);
    if (userData.rol !== 'cliente') {
        window.location.href = 'login.html';
        return;
    }
    
    clienteActual = obtenerClientes().find(c => c.cedula === userData.cedula);
    if (!clienteActual) {
        mostrarToast('Cliente no encontrado', 'error');
        cerrarSesion();
        return;
    }
    
    document.getElementById('usuarioNombre').textContent = `Bienvenido, ${clienteActual.nombre_completo}`;
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    verificarSesion();
    inicializarTabs();
    cargarServiciosEnFormulario();
    cargarTecnicosDisponibles();
    cargarMisSolicitudes();
    inicializarTabsServicios();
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

// Inicializar tabs de servicios
function inicializarTabsServicios() {
    cambiarTabServicios('servicios');
}

// Cambiar tab de servicios
function cambiarTabServicios(tab) {
    // Actualizar botones
    document.querySelectorAll('.tab-servicio-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tab-servicio') === tab) {
            btn.classList.add('active');
        }
    });
    
    // Actualizar ventanas
    document.querySelectorAll('.ventana-servicios').forEach(ventana => {
        ventana.classList.remove('active');
    });
    
    document.getElementById(`ventana-${tab}`).classList.add('active');
}

// Cargar servicios en el formulario por ventanas
function cargarServiciosEnFormulario() {
    // Mantenimiento Hardware
    const mantenimientoHardware = obtenerServiciosMantenimientoHardware();
    const containerMH = document.getElementById('serviciosMantenimientoHardware');
    containerMH.innerHTML = '';
    mantenimientoHardware.forEach(servicio => {
        const div = crearCheckboxServicio(servicio);
        containerMH.appendChild(div);
    });
    
    // Software Correctivo
    const softwareCorrectivo = obtenerServiciosSoftwareCorrectivo();
    const containerSC = document.getElementById('serviciosSoftwareCorrectivo');
    containerSC.innerHTML = '';
    softwareCorrectivo.forEach(servicio => {
        const div = crearCheckboxServicio(servicio);
        containerSC.appendChild(div);
    });
    
    // Preventivo de Software
    const preventivoSoftware = obtenerServiciosPreventivoSoftware();
    const containerPS = document.getElementById('serviciosPreventivoSoftware');
    containerPS.innerHTML = '';
    preventivoSoftware.forEach(servicio => {
        const div = crearCheckboxServicio(servicio);
        containerPS.appendChild(div);
    });
    
    // Capacitaciones
    const capacitaciones = obtenerCapacitaciones();
    const containerCap = document.getElementById('serviciosCapacitaciones');
    containerCap.innerHTML = '';
    capacitaciones.forEach(servicio => {
        const div = document.createElement('div');
        div.className = 'servicio-checkbox';
        div.innerHTML = `
            <input type="checkbox" 
                   id="servicio_${servicio.id}" 
                   value="${servicio.id}" 
                   data-precio="${servicio.precio}"
                   data-precio-hora="true"
                   onchange="calcularTotalSolicitud()">
            <label for="servicio_${servicio.id}">${servicio.nombre}</label>
            <div class="capacitacion-horas">
                <label for="horas_${servicio.id}" style="font-size: 0.9rem; color: var(--text-secondary);">Horas:</label>
                <input type="number" 
                       id="horas_${servicio.id}" 
                       min="1" 
                       value="1" 
                       data-servicio-id="${servicio.id}"
                       onchange="calcularTotalSolicitud()"
                       style="width: 60px;">
                <span class="precio">$${formatearPrecio(servicio.precio)}/hora</span>
            </div>
        `;
        containerCap.appendChild(div);
    });
    
    // Accesorios
    const accesorios = obtenerAccesorios();
    const containerAcc = document.getElementById('serviciosAccesorios');
    containerAcc.innerHTML = '';
    
    // Agrupar accesorios por tipo
    const memoriaUSB = accesorios.filter(a => a.subcategoria === 'memoria-usb');
    const memoriaRAM = accesorios.filter(a => a.subcategoria === 'memoria-ram');
    const discoSSD = accesorios.filter(a => a.subcategoria === 'disco-ssd');
    const otrosAccesorios = accesorios.filter(a => !a.subcategoria);
    
    // Otros accesorios
    otrosAccesorios.forEach(servicio => {
        const div = crearCheckboxServicio(servicio);
        containerAcc.appendChild(div);
    });
    
    // Memoria USB
    if (memoriaUSB.length > 0) {
        const grupoDiv = document.createElement('div');
        grupoDiv.className = 'subcategoria-servicios';
        grupoDiv.innerHTML = `
            <h4 style="margin-bottom: 10px; color: var(--primary-color);">
                <i class="fas fa-usb"></i> Memoria USB
            </h4>
        `;
        const serviciosDiv = document.createElement('div');
        serviciosDiv.className = 'servicios-seleccion';
        memoriaUSB.forEach(servicio => {
            const div = crearCheckboxServicio(servicio);
            serviciosDiv.appendChild(div);
        });
        grupoDiv.appendChild(serviciosDiv);
        containerAcc.appendChild(grupoDiv);
    }
    
    // Memoria RAM
    if (memoriaRAM.length > 0) {
        const grupoDiv = document.createElement('div');
        grupoDiv.className = 'subcategoria-servicios';
        grupoDiv.style.marginTop = '20px';
        grupoDiv.innerHTML = `
            <h4 style="margin-bottom: 10px; color: var(--primary-color);">
                <i class="fas fa-memory"></i> Memoria RAM
            </h4>
        `;
        const serviciosDiv = document.createElement('div');
        serviciosDiv.className = 'servicios-seleccion';
        memoriaRAM.forEach(servicio => {
            const div = crearCheckboxServicio(servicio);
            serviciosDiv.appendChild(div);
        });
        grupoDiv.appendChild(serviciosDiv);
        containerAcc.appendChild(grupoDiv);
    }
    
    // Disco SSD
    if (discoSSD.length > 0) {
        const grupoDiv = document.createElement('div');
        grupoDiv.className = 'subcategoria-servicios';
        grupoDiv.style.marginTop = '20px';
        grupoDiv.innerHTML = `
            <h4 style="margin-bottom: 10px; color: var(--primary-color);">
                <i class="fas fa-hdd"></i> Disco Duro SSD
            </h4>
        `;
        const serviciosDiv = document.createElement('div');
        serviciosDiv.className = 'servicios-seleccion';
        discoSSD.forEach(servicio => {
            const div = crearCheckboxServicio(servicio);
            serviciosDiv.appendChild(div);
        });
        grupoDiv.appendChild(serviciosDiv);
        containerAcc.appendChild(grupoDiv);
    }
}

// Crear checkbox de servicio
function crearCheckboxServicio(servicio) {
    const div = document.createElement('div');
    div.className = 'servicio-checkbox';
    div.innerHTML = `
        <input type="checkbox" 
               id="servicio_${servicio.id}" 
               value="${servicio.id}" 
               data-precio="${servicio.precio}"
               onchange="calcularTotalSolicitud()">
        <label for="servicio_${servicio.id}">${servicio.nombre}</label>
        <span class="precio">$${formatearPrecio(servicio.precio)}</span>
    `;
    return div;
}

// Cargar técnicos disponibles (solo los que no tienen servicio activo)
function cargarTecnicosDisponibles() {
    const tecnicos = obtenerTecnicos();
    const tecnicosDisponibles = tecnicos.filter(t => !tecnicoTieneServicioActivo(t.id));
    
    const select = document.getElementById('solicitudTecnico');
    const mensajeDiv = document.getElementById('mensajeTecnicosNoDisponibles');
    const textoMensaje = document.getElementById('textoMensajeTecnicos');
    
    select.innerHTML = '<option value="">Seleccionar técnico...</option>';
    
    if (tecnicosDisponibles.length === 0) {
        select.innerHTML = '<option value="">No hay técnicos disponibles en este momento</option>';
        select.disabled = true;
        
        // Obtener fecha de disponibilidad
        const fechaDisponibilidad = obtenerFechaDisponibilidadTecnicos();
        if (fechaDisponibilidad) {
            const fechaFormateada = fechaDisponibilidad.toLocaleDateString('es-CO', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            textoMensaje.textContent = `Todos los técnicos están ocupados. Puede realizar su solicitud nuevamente el ${fechaFormateada}.`;
            mensajeDiv.style.display = 'block';
        } else {
            textoMensaje.textContent = 'No hay técnicos disponibles en este momento. Por favor, intente más tarde.';
            mensajeDiv.style.display = 'block';
        }
        return;
    }
    
    select.disabled = false;
    mensajeDiv.style.display = 'none';
    tecnicosDisponibles.forEach(tecnico => {
        const option = document.createElement('option');
        option.value = tecnico.id;
        option.textContent = `${tecnico.nombre} ${tecnico.apellido} (${tecnico.cedula})`;
        select.appendChild(option);
    });
}

// Calcular total
function calcularTotalSolicitud() {
    const checkboxes = document.querySelectorAll('.ventana-servicios.active input[type="checkbox"]:checked');
    let total = 0;
    let totalHorasCapacitaciones = 0;
    
    checkboxes.forEach(checkbox => {
        const servicioId = parseInt(checkbox.value);
        const servicio = obtenerServicios().find(s => s.id === servicioId);
        
        if (servicio && servicio.categoria === 'capacitaciones') {
            // Para capacitaciones, multiplicar por horas
            const horasInput = document.getElementById(`horas_${servicioId}`);
            const horas = horasInput ? parseInt(horasInput.value) || 1 : 1;
            total += servicio.precio * horas;
            totalHorasCapacitaciones += horas;
        } else {
            const precio = parseFloat(checkbox.getAttribute('data-precio')) || 0;
            total += precio;
        }
    });
    
    document.getElementById('totalSolicitud').textContent = formatearPrecio(total);
    
    // Mostrar abono requerido para capacitaciones
    const abonoDiv = document.getElementById('abonoCapacitaciones');
    if (totalHorasCapacitaciones > 0) {
        const abonoRequerido = totalHorasCapacitaciones * 10000;
        document.getElementById('abonoRequerido').textContent = formatearPrecio(abonoRequerido);
        abonoDiv.style.display = 'block';
    } else {
        abonoDiv.style.display = 'none';
    }
}

// Crear solicitud
function crearSolicitud(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const equipo = formData.get('equipo');
    
    if (!equipo || equipo.trim() === '') {
        mostrarToast('Debe registrar el equipo', 'error');
        return;
    }
    
    // Obtener servicios seleccionados de todas las ventanas
    const serviciosSeleccionados = [];
    const horasCapacitaciones = {};
    
    document.querySelectorAll('.ventana-servicios input[type="checkbox"]:checked').forEach(checkbox => {
        const servicioId = parseInt(checkbox.value);
        serviciosSeleccionados.push(servicioId);
        
        // Si es capacitación, obtener horas
        const servicio = obtenerServicios().find(s => s.id === servicioId);
        if (servicio && servicio.categoria === 'capacitaciones') {
            const horasInput = document.getElementById(`horas_${servicioId}`);
            const horas = horasInput ? parseInt(horasInput.value) || 1 : 1;
            horasCapacitaciones[servicioId] = horas;
        }
    });

    if (serviciosSeleccionados.length === 0) {
        mostrarToast('Debe seleccionar al menos un servicio', 'error');
        return;
    }

    // Verificar abono para capacitaciones
    let totalHorasCapacitaciones = 0;
    serviciosSeleccionados.forEach(servId => {
        if (horasCapacitaciones[servId]) {
            totalHorasCapacitaciones += horasCapacitaciones[servId];
        }
    });
    
    if (totalHorasCapacitaciones > 0) {
        const abonoRequerido = totalHorasCapacitaciones * 10000;
        const confirmarAbono = confirm(
            `Para las capacitaciones seleccionadas se requiere un abono de $${formatearPrecio(abonoRequerido)} ` +
            `($10.000 por cada hora). ¿Desea continuar con la solicitud?`
        );
        if (!confirmarAbono) {
            return;
        }
    }

    const tecnicoId = parseInt(formData.get('tecnico_id'));
    
    if (!tecnicoId) {
        mostrarToast('Debe seleccionar un técnico', 'error');
        return;
    }
    
    // Verificar que el técnico sigue disponible
    if (tecnicoTieneServicioActivo(tecnicoId)) {
        mostrarToast('El técnico seleccionado ya tiene un servicio activo. Por favor selecciona otro.', 'error');
        cargarTecnicosDisponibles();
        return;
    }

    const fecha = new Date();
    const año = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    const num = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
    const numeroOrden = `OS-${año}${mes}${dia}-${num}`;

    const servicios = obtenerServicios();
    let total = 0;
    serviciosSeleccionados.forEach(servId => {
        const servicio = servicios.find(s => s.id === servId);
        if (servicio) {
            if (servicio.categoria === 'capacitaciones' && horasCapacitaciones[servId]) {
                total += parseFloat(servicio.precio) * horasCapacitaciones[servId];
            } else {
                total += parseFloat(servicio.precio) || 0;
            }
        }
    });

    // Guardar equipo
    const equipos = obtenerEquipos();
    const nuevoEquipo = {
        id: equipos.length > 0 ? Math.max(...equipos.map(e => e.id)) + 1 : 1,
        cliente_id: clienteActual.id,
        descripcion: equipo,
        fecha_registro: new Date().toISOString()
    };
    equipos.push(nuevoEquipo);
    guardarEquipos(equipos);

    const ordenes = obtenerOrdenes();
    const nuevaOrden = {
        id: ordenes.length > 0 ? Math.max(...ordenes.map(o => o.id)) + 1 : 1,
        numero_orden: numeroOrden,
        cliente_id: clienteActual.id,
        tecnico_id: tecnicoId,
        equipo_id: nuevoEquipo.id,
        equipo: equipo,
        estado: 'Pendiente',
        observaciones: formData.get('observaciones') || '',
        servicios: serviciosSeleccionados,
        horas_capacitaciones: horasCapacitaciones,
        total: total,
        abono_capacitaciones: totalHorasCapacitaciones > 0 ? totalHorasCapacitaciones * 10000 : 0,
        fecha_creacion: new Date().toISOString(),
        fecha_inicio: null,
        fecha_finalizacion: null,
        dias_entrega: null,
        texto_tecnico: null,
        capacitaciones_info: null
    };

    ordenes.push(nuevaOrden);
    guardarOrdenes(ordenes);
    
    // Enviar correo de confirmación de solicitud
    const tecnico = obtenerTecnicos().find(t => t.id === tecnicoId);
    if (typeof enviarCorreo !== 'undefined') {
        const correoHTML = correoSolicitudCreada(nuevaOrden, clienteActual, tecnico);
        enviarCorreo(clienteActual.email, clienteActual.nombre_completo, `Solicitud de Servicio - ${numeroOrden}`, correoHTML)
            .then(enviado => {
                if (enviado) {
                    console.log('Correo de solicitud creada enviado');
                }
            });
    }
    
    mostrarToast('Solicitud creada correctamente', 'success');
    event.target.reset();
    document.getElementById('totalSolicitud').textContent = '0.00';
    document.getElementById('abonoCapacitaciones').style.display = 'none';
    document.querySelectorAll('.ventana-servicios input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('.ventana-servicios input[type="number"]').forEach(input => {
        if (input.id.startsWith('horas_')) {
            input.value = 1;
        }
    });
    
    setTimeout(() => {
        cargarMisSolicitudes();
        cargarTecnicosDisponibles();
    }, 500);
}

// Cargar mis solicitudes
function cargarMisSolicitudes() {
    const ordenes = obtenerOrdenes()
        .filter(o => o.cliente_id === clienteActual.id)
        .sort((a, b) => new Date(b.fecha_creacion) - new Date(a.fecha_creacion));
    
    const tecnicos = obtenerTecnicos();
    const servicios = obtenerServicios();
    const container = document.getElementById('misSolicitudes');
    container.innerHTML = '';

    if (ordenes.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-clipboard-list"></i><p>No tienes solicitudes de servicio</p></div>';
        return;
    }

    ordenes.forEach(orden => {
        const tecnico = tecnicos.find(t => t.id === orden.tecnico_id);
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
                    <p>Técnico: ${tecnico ? `${tecnico.nombre} ${tecnico.apellido}` : 'N/A'}</p>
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
            </div>
            ${serviciosHTML ? `
                <div class="orden-servicios">
                    <h4>Servicios:</h4>
                    <div class="servicios-list">${serviciosHTML}</div>
                </div>
            ` : ''}
            ${orden.observaciones ? `
                <div class="orden-servicios">
                    <h4>Observaciones:</h4>
                    <p>${orden.observaciones}</p>
                </div>
            ` : ''}
            ${orden.texto_tecnico ? `
                <div class="orden-servicios" style="margin-top: 15px;">
                    <h4>Información del Técnico:</h4>
                    <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-top: 10px;">
                        <p style="white-space: pre-wrap; margin: 0;">${orden.texto_tecnico}</p>
                    </div>
                </div>
            ` : ''}
            ${orden.dias_entrega ? `
                <div class="orden-detalle-item">
                    <strong>Tiempo estimado:</strong> ${orden.dias_entrega} día(s)
                </div>
            ` : ''}
            ${orden.capacitaciones_info && orden.capacitaciones_info.length > 0 ? `
                <div class="orden-servicios" style="margin-top: 15px;">
                    <h4><i class="fas fa-graduation-cap"></i> Información de Capacitaciones:</h4>
                    ${orden.capacitaciones_info.map(cap => `
                        <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-top: 10px;">
                            <strong>${cap.nombre}</strong><br>
                            <i class="fas fa-calendar"></i> Fecha: ${cap.fecha}<br>
                            <i class="fas fa-clock"></i> Hora: ${cap.hora}<br>
                            <i class="fas fa-map-marker-alt"></i> Lugar: ${cap.lugar}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            ${orden.estado === 'Completada' ? `
                <div class="orden-acciones" style="margin-top: 15px;">
                    <button class="btn btn-success" onclick="descargarTicketPDF(${orden.id})">
                        <i class="fas fa-file-pdf"></i> Descargar Ticket PDF
                    </button>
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

// Descargar Ticket PDF
function descargarTicketPDF(ordenId) {
    const orden = obtenerOrdenes().find(o => o.id === ordenId);
    if (!orden || orden.estado !== 'Completada') {
        mostrarToast('Solo se pueden descargar tickets de servicios completados', 'error');
        return;
    }
    
    const cliente = clienteActual;
    const tecnico = obtenerTecnicos().find(t => t.id === orden.tecnico_id);
    const servicios = obtenerServicios();
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPos = margin;
    
    // Encabezado
    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235);
    doc.text('TICKET DE SERVICIO', pageWidth / 2, yPos, { align: 'center' });
    yPos += 10;
    
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text(`N° ${orden.numero_orden}`, pageWidth / 2, yPos, { align: 'center' });
    yPos += 15;
    
    // Línea separadora
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 10;
    
    // Información del Cliente
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('INFORMACIÓN DEL CLIENTE', margin, yPos);
    yPos += 8;
    
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);
    doc.text(`Nombre: ${cliente.nombre_completo}`, margin, yPos);
    yPos += 6;
    doc.text(`Cédula: ${cliente.cedula}`, margin, yPos);
    yPos += 6;
    if (cliente.telefono) {
        doc.text(`Teléfono: ${cliente.telefono}`, margin, yPos);
        yPos += 6;
    }
    if (cliente.ciudad) {
        doc.text(`Ciudad: ${cliente.ciudad}`, margin, yPos);
        yPos += 6;
    }
    if (cliente.direccion) {
        doc.text(`Dirección: ${cliente.direccion}`, margin, yPos);
        yPos += 6;
    }
    yPos += 5;
    
    // Información del Técnico
    doc.setFont(undefined, 'bold');
    doc.text('TÉCNICO QUE REALIZÓ EL SERVICIO', margin, yPos);
    yPos += 8;
    
    doc.setFont(undefined, 'normal');
    doc.text(`Nombre: ${tecnico ? `${tecnico.nombre} ${tecnico.apellido}` : 'N/A'}`, margin, yPos);
    yPos += 6;
    if (tecnico && tecnico.cedula) {
        doc.text(`Cédula: ${tecnico.cedula}`, margin, yPos);
        yPos += 6;
    }
    yPos += 5;
    
    // Estado y Fechas
    doc.setFont(undefined, 'bold');
    doc.text('ESTADO:', pageWidth - margin - 50, yPos - 10);
    doc.setFont(undefined, 'normal');
    doc.text(orden.estado, pageWidth - margin - 50, yPos - 3);
    
    doc.setFont(undefined, 'bold');
    doc.text('FECHA CREACIÓN:', pageWidth - margin - 50, yPos + 5);
    doc.setFont(undefined, 'normal');
    doc.text(formatearFecha(orden.fecha_creacion), pageWidth - margin - 50, yPos + 12);
    
    if (orden.fecha_finalizacion) {
        doc.setFont(undefined, 'bold');
        doc.text('FECHA COMPLETADO:', pageWidth - margin - 50, yPos + 20);
        doc.setFont(undefined, 'normal');
        doc.text(formatearFecha(orden.fecha_finalizacion), pageWidth - margin - 50, yPos + 27);
        yPos += 10;
    }
    
    yPos += 20;
    
    // Línea separadora
    doc.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 10;
    
    // Servicios
    doc.setFont(undefined, 'bold');
    doc.setFontSize(12);
    doc.text('SERVICIOS REALIZADOS', margin, yPos);
    yPos += 10;
    
    if (orden.servicios && orden.servicios.length > 0) {
        let serviciosTablaY = yPos;
        doc.setFontSize(9);
        
        // Encabezado de tabla
        doc.setFont(undefined, 'bold');
        doc.text('Servicio', margin, serviciosTablaY);
        doc.text('Precio', pageWidth - margin - 30, serviciosTablaY, { align: 'right' });
        serviciosTablaY += 5;
        doc.line(margin, serviciosTablaY, pageWidth - margin, serviciosTablaY);
        serviciosTablaY += 5;
        
        doc.setFont(undefined, 'normal');
        orden.servicios.forEach(servId => {
            const servicio = servicios.find(s => s.id === servId);
            if (servicio) {
                if (serviciosTablaY > 250) {
                    doc.addPage();
                    serviciosTablaY = 20;
                }
                doc.text(servicio.nombre, margin, serviciosTablaY);
                doc.text('$' + formatearPrecio(servicio.precio), pageWidth - margin - 30, serviciosTablaY, { align: 'right' });
                serviciosTablaY += 6;
            }
        });
        
        yPos = serviciosTablaY + 5;
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 8;
        
        // Total
        doc.setFont(undefined, 'bold');
        doc.setFontSize(12);
        doc.text('TOTAL:', pageWidth - margin - 50, yPos, { align: 'right' });
        doc.text('$' + formatearPrecio(orden.total), pageWidth - margin, yPos, { align: 'right' });
        yPos += 15;
    }
    
    // Equipo
    if (orden.equipo) {
        yPos += 5;
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 10;
        
        doc.setFont(undefined, 'bold');
        doc.setFontSize(11);
        doc.text('EQUIPO:', margin, yPos);
        yPos += 8;
        
        doc.setFont(undefined, 'normal');
        doc.setFontSize(9);
        const equipo = doc.splitTextToSize(orden.equipo, pageWidth - 2 * margin);
        doc.text(equipo, margin, yPos);
        yPos += equipo.length * 5;
    }
    
    // Información de Capacitaciones
    if (orden.capacitaciones_info && orden.capacitaciones_info.length > 0) {
        yPos += 5;
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 10;
        
        doc.setFont(undefined, 'bold');
        doc.setFontSize(11);
        doc.text('INFORMACIÓN DE CAPACITACIONES:', margin, yPos);
        yPos += 8;
        
        doc.setFont(undefined, 'normal');
        doc.setFontSize(9);
        orden.capacitaciones_info.forEach(cap => {
            if (yPos > 250) {
                doc.addPage();
                yPos = 20;
            }
            doc.setFont(undefined, 'bold');
            doc.text(cap.nombre, margin, yPos);
            yPos += 6;
            doc.setFont(undefined, 'normal');
            doc.text(`Fecha: ${cap.fecha}`, margin, yPos);
            yPos += 5;
            doc.text(`Hora: ${cap.hora}`, margin, yPos);
            yPos += 5;
            doc.text(`Lugar: ${cap.lugar}`, margin, yPos);
            yPos += 8;
        });
    }
    
    // Información del Técnico
    if (orden.texto_tecnico) {
        yPos += 5;
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 10;
        
        doc.setFont(undefined, 'bold');
        doc.setFontSize(11);
        doc.text('INFORMACIÓN DEL TÉCNICO:', margin, yPos);
        yPos += 8;
        
        doc.setFont(undefined, 'normal');
        doc.setFontSize(9);
        const textoTecnico = doc.splitTextToSize(orden.texto_tecnico, pageWidth - 2 * margin);
        doc.text(textoTecnico, margin, yPos);
        yPos += textoTecnico.length * 5;
    }
    
    // Observaciones
    if (orden.observaciones) {
        yPos += 5;
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 10;
        
        doc.setFont(undefined, 'bold');
        doc.setFontSize(11);
        doc.text('OBSERVACIONES:', margin, yPos);
        yPos += 8;
        
        doc.setFont(undefined, 'normal');
        doc.setFontSize(9);
        const observaciones = doc.splitTextToSize(orden.observaciones, pageWidth - 2 * margin);
        doc.text(observaciones, margin, yPos);
    }
    
    // Pie de página
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text(
            `Página ${i} de ${totalPages} | Generado el ${new Date().toLocaleDateString('es-CO')}`,
            pageWidth / 2,
            doc.internal.pageSize.getHeight() - 10,
            { align: 'center' }
        );
    }
    
    // Guardar PDF
    doc.save(`Ticket_${orden.numero_orden}.pdf`);
    mostrarToast('Ticket PDF descargado correctamente', 'success');
}

function mostrarToast(mensaje, tipo = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = mensaje;
    toast.className = `toast ${tipo} show`;
    setTimeout(() => toast.classList.remove('show'), 3000);
}
