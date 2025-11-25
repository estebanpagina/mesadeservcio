// ============================================
// PANEL ADMINISTRADOR
// ============================================

// Verificar sesión
function verificarSesion() {
    const usuario = sessionStorage.getItem('usuario');
    if (!usuario) {
        window.location.href = 'login.html';
        return;
    }
    
    const userData = JSON.parse(usuario);
    if (userData.rol !== 'admin') {
        window.location.href = 'login.html';
        return;
    }
    
    document.getElementById('usuarioNombre').textContent = `Bienvenido, ${userData.nombre} ${userData.apellido}`;
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    verificarSesion();
    inicializarTabs();
    cargarDashboard();
    cargarTecnicos();
    cargarClientes();
    cargarOrdenes();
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

// Dashboard
function cargarDashboard() {
    actualizarEstadisticas();
    cargarOrdenesRecientes();
}

function actualizarEstadisticas() {
    const clientes = obtenerClientes();
    const tecnicos = obtenerTecnicos();
    const ordenes = obtenerOrdenes();
    
    document.getElementById('totalClientes').textContent = clientes.length;
    document.getElementById('totalTecnicos').textContent = tecnicos.length;
    document.getElementById('totalOrdenes').textContent = ordenes.length;
    
    let totalIngresos = 0;
    ordenes.forEach(orden => {
        if (orden.estado === 'Completada') {
            totalIngresos += parseFloat(orden.total) || 0;
        }
    });
    
    document.getElementById('totalIngresos').textContent = '$' + formatearPrecio(totalIngresos);
}

function cargarOrdenesRecientes() {
    const ordenes = obtenerOrdenes().slice(-5).reverse();
    const clientes = obtenerClientes();
    const tecnicos = obtenerTecnicos();
    const servicios = obtenerServicios();
    
    const container = document.getElementById('ordenesRecientes');
    container.innerHTML = '';
    
    if (ordenes.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-clipboard-list"></i><p>No hay órdenes de servicio</p></div>';
        return;
    }
    
    ordenes.forEach(orden => {
        const cliente = clientes.find(c => c.id === orden.cliente_id);
        const tecnico = tecnicos.find(t => t.id === orden.tecnico_id);
        const estadoClass = orden.estado.toLowerCase().replace(' ', '-');
        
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
                    <strong>Técnico:</strong> ${tecnico ? `${tecnico.nombre} ${tecnico.apellido}` : 'N/A'}
                </div>
                <div class="orden-detalle-item">
                    <strong>Fecha:</strong> ${formatearFecha(orden.fecha_creacion)}
                </div>
                <div class="orden-detalle-item">
                    <strong>Total:</strong> $${formatearPrecio(orden.total)}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Técnicos
function cargarTecnicos(busqueda = '') {
    let tecnicos = obtenerTecnicos();
    
    if (busqueda) {
        const busquedaLower = busqueda.toLowerCase();
        tecnicos = tecnicos.filter(t => 
            t.cedula.toLowerCase().includes(busquedaLower) ||
            t.nombre.toLowerCase().includes(busquedaLower) ||
            t.apellido.toLowerCase().includes(busquedaLower) ||
            t.email.toLowerCase().includes(busquedaLower)
        );
    }
    
    renderizarTecnicos(tecnicos);
}

function renderizarTecnicos(tecnicos) {
    const tbody = document.getElementById('tbodyTecnicos');
    tbody.innerHTML = '';
    
    if (tecnicos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">No hay técnicos registrados</td></tr>';
        return;
    }
    
    const ordenes = obtenerOrdenes();
    
    tecnicos.forEach(tecnico => {
        const tieneServicioActivo = tecnicoTieneServicioActivo(tecnico.id);
        const estado = tieneServicioActivo ? 'Ocupado' : 'Disponible';
        const estadoClass = tieneServicioActivo ? 'badge-proceso' : 'badge-completada';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${tecnico.cedula}</td>
            <td>${tecnico.nombre} ${tecnico.apellido}</td>
            <td>${tecnico.email}</td>
            <td>${tecnico.telefono || '-'}</td>
            <td><span class="badge ${estadoClass}">${estado}</span></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editarTecnico(${tecnico.id})">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn btn-sm btn-danger" onclick="eliminarTecnico(${tecnico.id})">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function abrirModalTecnico(id = null) {
    const modal = document.getElementById('modalTecnico');
    const form = document.getElementById('formTecnico');
    const titulo = document.getElementById('tituloModalTecnico');
    
    form.reset();
    document.getElementById('tecnicoId').value = '';
    
    if (id) {
        const tecnico = obtenerTecnicos().find(t => t.id === id);
        if (tecnico) {
            titulo.textContent = 'Editar Técnico';
            document.getElementById('tecnicoCedula').value = tecnico.cedula;
            document.getElementById('tecnicoCedula').disabled = true;
            document.getElementById('tecnicoNombre').value = tecnico.nombre;
            document.getElementById('tecnicoApellido').value = tecnico.apellido;
            document.getElementById('tecnicoEmail').value = tecnico.email;
            document.getElementById('tecnicoTelefono').value = tecnico.telefono || '';
            document.getElementById('tecnicoId').value = tecnico.id;
        }
    } else {
        titulo.textContent = 'Agregar Técnico';
        document.getElementById('tecnicoCedula').disabled = false;
    }
    
    modal.classList.add('active');
}

function cerrarModalTecnico() {
    document.getElementById('modalTecnico').classList.remove('active');
    document.getElementById('formTecnico').reset();
}

function guardarTecnico(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const tecnicos = obtenerTecnicos();
    const usuarios = obtenerUsuarios();
    
    const tecnicoId = formData.get('id');
    const isEdit = tecnicoId !== '';
    
    const nuevoTecnico = {
        id: isEdit ? parseInt(tecnicoId) : (tecnicos.length > 0 ? Math.max(...tecnicos.map(t => t.id)) + 1 : 1),
        cedula: formData.get('cedula'),
        nombre: formData.get('nombre'),
        apellido: formData.get('apellido'),
        email: formData.get('email'),
        password: formData.get('password'),
        telefono: formData.get('telefono') || '',
        fecha_registro: isEdit ? obtenerTecnicos().find(t => t.id === parseInt(tecnicoId))?.fecha_registro : new Date().toISOString()
    };
    
    if (isEdit) {
        const index = tecnicos.findIndex(t => t.id === nuevoTecnico.id);
        if (index >= 0) {
            tecnicos[index] = nuevoTecnico;
        }
        
        // Actualizar usuario
        const usuarioIndex = usuarios.findIndex(u => u.cedula === nuevoTecnico.cedula);
        if (usuarioIndex >= 0) {
            usuarios[usuarioIndex].nombre = nuevoTecnico.nombre;
            usuarios[usuarioIndex].apellido = nuevoTecnico.apellido;
            usuarios[usuarioIndex].email = nuevoTecnico.email;
            usuarios[usuarioIndex].password = nuevoTecnico.password;
            usuarios[usuarioIndex].telefono = nuevoTecnico.telefono;
        }
        
        mostrarToast('Técnico actualizado correctamente', 'success');
    } else {
        // Verificar si ya existe
        if (tecnicos.some(t => t.cedula === nuevoTecnico.cedula)) {
            mostrarToast('La cédula ya está registrada', 'error');
            return;
        }
        if (usuarios.some(u => u.email === nuevoTecnico.email)) {
            mostrarToast('El email ya está registrado', 'error');
            return;
        }
        
        tecnicos.push(nuevoTecnico);
        
        // Crear usuario técnico
        const nuevoUsuario = {
            id: usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1,
            email: nuevoTecnico.email,
            password: nuevoTecnico.password,
            nombre: nuevoTecnico.nombre,
            apellido: nuevoTecnico.apellido,
            cedula: nuevoTecnico.cedula,
            telefono: nuevoTecnico.telefono,
            ciudad: '',
            direccion: '',
            rol: 'tecnico',
            fecha_registro: new Date().toISOString()
        };
        usuarios.push(nuevoUsuario);
        guardarUsuarios(usuarios);
        
        mostrarToast('Técnico agregado correctamente', 'success');
    }
    
    guardarTecnicos(tecnicos);
    cargarTecnicos();
    cerrarModalTecnico();
    cargarDashboard();
}

function editarTecnico(id) {
    abrirModalTecnico(id);
}

function eliminarTecnico(id) {
    if (confirm('¿Está seguro de eliminar este técnico?')) {
        const tecnicos = obtenerTecnicos();
        const tecnico = tecnicos.find(t => t.id === id);
        
        if (tecnicoTieneServicioActivo(id)) {
            mostrarToast('No se puede eliminar: el técnico tiene un servicio activo', 'error');
            return;
        }
        
        const nuevosTecnicos = tecnicos.filter(t => t.id !== id);
        guardarTecnicos(nuevosTecnicos);
        
        // Eliminar usuario
        const usuarios = obtenerUsuarios();
        const nuevosUsuarios = usuarios.filter(u => u.cedula !== tecnico.cedula);
        guardarUsuarios(nuevosUsuarios);
        
        mostrarToast('Técnico eliminado correctamente', 'success');
        cargarTecnicos();
        cargarDashboard();
    }
}

function buscarTecnicos() {
    const busqueda = document.getElementById('buscarTecnico').value;
    cargarTecnicos(busqueda);
}

// Clientes
function cargarClientes(busqueda = '') {
    let clientes = obtenerClientes();
    
    if (busqueda) {
        const busquedaLower = busqueda.toLowerCase();
        clientes = clientes.filter(c => 
            c.cedula.toLowerCase().includes(busquedaLower) ||
            c.nombre_completo.toLowerCase().includes(busquedaLower) ||
            c.email.toLowerCase().includes(busquedaLower)
        );
    }
    
    renderizarClientes(clientes);
}

function renderizarClientes(clientes) {
    const tbody = document.getElementById('tbodyClientes');
    tbody.innerHTML = '';
    
    if (clientes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">No hay clientes registrados</td></tr>';
        return;
    }
    
    clientes.forEach(cliente => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${cliente.cedula}</td>
            <td>${cliente.nombre_completo}</td>
            <td>${cliente.email || '-'}</td>
            <td>${cliente.telefono || '-'}</td>
            <td>${cliente.ciudad || '-'}</td>
        `;
        tbody.appendChild(row);
    });
}

function buscarClientes() {
    const busqueda = document.getElementById('buscarCliente').value;
    cargarClientes(busqueda);
}

// Órdenes
function cargarOrdenes(estado = '', busqueda = '') {
    let ordenes = obtenerOrdenes();
    const clientes = obtenerClientes();
    const tecnicos = obtenerTecnicos();
    
    if (estado) {
        ordenes = ordenes.filter(o => o.estado === estado);
    }
    
    if (busqueda) {
        const busquedaLower = busqueda.toLowerCase();
        ordenes = ordenes.filter(o => 
            o.numero_orden.toLowerCase().includes(busquedaLower) ||
            o.cliente_id.toString().includes(busquedaLower)
        );
    }
    
    ordenes.sort((a, b) => new Date(b.fecha_creacion) - new Date(a.fecha_creacion));
    
    renderizarOrdenes(ordenes, clientes, tecnicos);
}

function renderizarOrdenes(ordenes, clientes, tecnicos) {
    const tbody = document.getElementById('tbodyOrdenes');
    tbody.innerHTML = '';
    
    if (ordenes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No hay órdenes de servicio</td></tr>';
        return;
    }
    
    ordenes.forEach(orden => {
        const cliente = clientes.find(c => c.id === orden.cliente_id);
        const tecnico = tecnicos.find(t => t.id === orden.tecnico_id);
        const estadoClass = orden.estado.toLowerCase().replace(' ', '-');
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${orden.numero_orden}</td>
            <td>${cliente ? cliente.nombre_completo : 'N/A'}</td>
            <td>${tecnico ? `${tecnico.nombre} ${tecnico.apellido}` : 'N/A'}</td>
            <td>${formatearFecha(orden.fecha_creacion)}</td>
            <td><span class="badge badge-${estadoClass}">${orden.estado}</span></td>
            <td>$${formatearPrecio(orden.total)}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="verDetalleOrden(${orden.id})">
                    <i class="fas fa-eye"></i> Ver
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function filtrarOrdenes() {
    const estado = document.getElementById('filtroEstado').value;
    const busqueda = document.getElementById('buscarOrden').value;
    cargarOrdenes(estado, busqueda);
}

function buscarOrdenes() {
    filtrarOrdenes();
}

function verDetalleOrden(id) {
    const orden = obtenerOrdenes().find(o => o.id === id);
    if (!orden) return;
    
    const cliente = obtenerClientes().find(c => c.id === orden.cliente_id);
    const tecnico = obtenerTecnicos().find(t => t.id === orden.tecnico_id);
    const servicios = obtenerServicios();
    
    let serviciosTexto = '';
    if (orden.servicios && orden.servicios.length > 0) {
        orden.servicios.forEach(servId => {
            const servicio = servicios.find(s => s.id === servId);
            if (servicio) {
                serviciosTexto += `- ${servicio.nombre}: $${formatearPrecio(servicio.precio)}\n`;
            }
        });
    }
    
    const detalle = `
ORDEN DE SERVICIO #${orden.numero_orden}

Cliente: ${cliente ? cliente.nombre_completo : 'N/A'}
Técnico: ${tecnico ? `${tecnico.nombre} ${tecnico.apellido}` : 'N/A'}
Estado: ${orden.estado}
Fecha: ${formatearFecha(orden.fecha_creacion)}

SERVICIOS:
${serviciosTexto || 'Ninguno'}

Total: $${formatearPrecio(orden.total)}

Observaciones: ${orden.observaciones || 'Ninguna'}
    `;
    
    alert(detalle);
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

// Cerrar modales al hacer clic fuera
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.classList.remove('active');
        }
    });
}


