// ============================================
// SISTEMA DE DATOS - LOCALSTORAGE
// ============================================

// Servicios disponibles organizados por categorías
const SERVICIOS_DISPONIBLES = [
    // VENTANA 1: SERVICIOS - Mantenimiento Hardware
    { id: 1, categoria: 'servicios', subcategoria: 'mantenimiento-hardware', nombre: 'Mantenimiento Predictivo', descripcion: 'Mantenimiento predictivo de hardware', precio: 20000 },
    { id: 2, categoria: 'servicios', subcategoria: 'mantenimiento-hardware', nombre: 'Mantenimiento Preventivo', descripcion: 'Mantenimiento preventivo de hardware', precio: 65000 },
    { id: 3, categoria: 'servicios', subcategoria: 'mantenimiento-hardware', nombre: 'Mantenimiento Correctivo', descripcion: 'Mantenimiento correctivo de hardware', precio: 35000 },
    
    // VENTANA 1: SERVICIOS - Software Correctivo
    { id: 4, categoria: 'servicios', subcategoria: 'software-correctivo', nombre: 'Software Correctivo - Software', descripcion: 'Corrección de problemas de software', precio: 80000 },
    { id: 5, categoria: 'servicios', subcategoria: 'software-correctivo', nombre: 'Software Correctivo - Board', descripcion: 'Corrección de problemas de placa madre', precio: 0 },
    { id: 6, categoria: 'servicios', subcategoria: 'software-correctivo', nombre: 'Software Correctivo - RAM', descripcion: 'Corrección de problemas de memoria RAM', precio: 0 },
    { id: 7, categoria: 'servicios', subcategoria: 'software-correctivo', nombre: 'Software Correctivo - Procesador', descripcion: 'Corrección de problemas de procesador', precio: 0 },
    { id: 8, categoria: 'servicios', subcategoria: 'software-correctivo', nombre: 'Software Correctivo - Ventiladores', descripcion: 'Corrección de problemas de ventiladores', precio: 0 },
    { id: 9, categoria: 'servicios', subcategoria: 'software-correctivo', nombre: 'Software Correctivo - Disipadores', descripcion: 'Corrección de problemas de disipadores', precio: 0 },
    { id: 10, categoria: 'servicios', subcategoria: 'software-correctivo', nombre: 'Software Correctivo - Disco Duro', descripcion: 'Corrección de problemas de disco duro', precio: 0 },
    
    // VENTANA 1: SERVICIOS - Preventivo de Software
    { id: 11, categoria: 'servicios', subcategoria: 'preventivo-software', nombre: 'Actualización de Office', descripcion: 'Actualización de Microsoft Office', precio: 30000 },
    { id: 12, categoria: 'servicios', subcategoria: 'preventivo-software', nombre: 'WinRAR', descripcion: 'Instalación de WinRAR', precio: 15000 },
    { id: 13, categoria: 'servicios', subcategoria: 'preventivo-software', nombre: 'Activadores o Validadores', descripcion: 'Instalación de activadores o validadores', precio: 20000 },
    
    // VENTANA 2: CAPACITACIONES ($27.000 por hora)
    { id: 14, categoria: 'capacitaciones', nombre: 'Word Básico', descripcion: 'Capacitación en Word básico', precio: 27000, precio_por_hora: true },
    { id: 15, categoria: 'capacitaciones', nombre: 'Excel Intermedio', descripcion: 'Capacitación en Excel intermedio', precio: 27000, precio_por_hora: true },
    { id: 16, categoria: 'capacitaciones', nombre: 'PowerPoint Profesional', descripcion: 'Capacitación en PowerPoint profesional', precio: 27000, precio_por_hora: true },
    { id: 17, categoria: 'capacitaciones', nombre: 'Outlook', descripcion: 'Capacitación en Outlook', precio: 27000, precio_por_hora: true },
    { id: 18, categoria: 'capacitaciones', nombre: 'Access Intermedio', descripcion: 'Capacitación en Access intermedio', precio: 27000, precio_por_hora: true },
    { id: 19, categoria: 'capacitaciones', nombre: 'Manejo de Archivos y Carpetas', descripcion: 'Capacitación en manejo de archivos y carpetas', precio: 27000, precio_por_hora: true },
    
    // VENTANA 3: ACCESORIOS
    { id: 20, categoria: 'accesorios', nombre: 'Teclado', descripcion: 'Teclado', precio: 30000 },
    { id: 21, categoria: 'accesorios', nombre: 'Mouse', descripcion: 'Mouse', precio: 20000 },
    { id: 22, categoria: 'accesorios', subcategoria: 'memoria-usb', nombre: 'Memoria USB 16 GB', descripcion: 'Memoria USB de 16 GB', precio: 20000 },
    { id: 23, categoria: 'accesorios', subcategoria: 'memoria-usb', nombre: 'Memoria USB 32 GB', descripcion: 'Memoria USB de 32 GB', precio: 25000 },
    { id: 24, categoria: 'accesorios', subcategoria: 'memoria-usb', nombre: 'Memoria USB 64 GB', descripcion: 'Memoria USB de 64 GB', precio: 35000 },
    { id: 25, categoria: 'accesorios', subcategoria: 'memoria-usb', nombre: 'Memoria USB 128 GB', descripcion: 'Memoria USB de 128 GB', precio: 65000 },
    { id: 26, categoria: 'accesorios', nombre: 'Pantalla', descripcion: 'Pantalla', precio: 300000 },
    { id: 27, categoria: 'accesorios', nombre: 'Cámara Web', descripcion: 'Cámara web', precio: 60000 },
    { id: 28, categoria: 'accesorios', nombre: 'Altavoces', descripcion: 'Altavoces', precio: 45000 },
    { id: 29, categoria: 'accesorios', nombre: 'Cable HDMI', descripcion: 'Cable HDMI', precio: 15000 },
    { id: 30, categoria: 'accesorios', nombre: 'Cable USB (USBA-USBC)', descripcion: 'Cable USB tipo A a tipo C', precio: 20000 },
    { id: 31, categoria: 'accesorios', nombre: 'Micrófono', descripcion: 'Micrófono', precio: 50000 },
    { id: 32, categoria: 'accesorios', subcategoria: 'memoria-ram', nombre: 'Memoria RAM 2GB', descripcion: 'Memoria RAM de 2GB', precio: 20000 },
    { id: 33, categoria: 'accesorios', subcategoria: 'memoria-ram', nombre: 'Memoria RAM 4GB', descripcion: 'Memoria RAM de 4GB', precio: 39910 },
    { id: 34, categoria: 'accesorios', subcategoria: 'memoria-ram', nombre: 'Memoria RAM 8GB', descripcion: 'Memoria RAM de 8GB', precio: 72931 },
    { id: 35, categoria: 'accesorios', subcategoria: 'memoria-ram', nombre: 'Memoria RAM 16GB', descripcion: 'Memoria RAM de 16GB', precio: 180686 },
    { id: 36, categoria: 'accesorios', subcategoria: 'memoria-ram', nombre: 'Memoria RAM 32GB', descripcion: 'Memoria RAM de 32GB', precio: 294000 },
    { id: 37, categoria: 'accesorios', subcategoria: 'disco-ssd', nombre: 'Disco Duro SSD 500GB', descripcion: 'Disco duro SSD de 500GB', precio: 89000 },
    { id: 38, categoria: 'accesorios', subcategoria: 'disco-ssd', nombre: 'Disco Duro SSD 1TB', descripcion: 'Disco duro SSD de 1TB', precio: 16900 }
];

// Inicializar datos en localStorage
function inicializarDatos() {
    // Servicios - solo inicializar si no existen
    if (!localStorage.getItem('servicios') || localStorage.getItem('servicios') === '[]') {
        localStorage.setItem('servicios', JSON.stringify(SERVICIOS_DISPONIBLES));
    }

    // Usuarios (incluye admin)
    if (!localStorage.getItem('usuarios')) {
        const usuarios = [
            {
                id: 1,
                email: 'davinson.ms@sena.edu.co',
                password: '123456789',
                nombre: 'Davinson',
                apellido: 'Administrador',
                cedula: '1000000000',
                telefono: '',
                ciudad: '',
                direccion: '',
                rol: 'admin',
                fecha_registro: new Date().toISOString()
            }
        ];
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
    }

    // Técnicos
    if (!localStorage.getItem('tecnicos')) {
        localStorage.setItem('tecnicos', JSON.stringify([]));
    }

    // Clientes
    if (!localStorage.getItem('clientes')) {
        localStorage.setItem('clientes', JSON.stringify([]));
    }

    // Órdenes de servicio
    if (!localStorage.getItem('ordenes')) {
        localStorage.setItem('ordenes', JSON.stringify([]));
    }
    
    // Equipos
    if (!localStorage.getItem('equipos')) {
        localStorage.setItem('equipos', JSON.stringify([]));
    }
}

// Funciones para equipos
function obtenerEquipos() {
    return JSON.parse(localStorage.getItem('equipos') || '[]');
}

function guardarEquipos(equipos) {
    localStorage.setItem('equipos', JSON.stringify(equipos));
}

// Obtener fecha de disponibilidad más próxima de técnicos
function obtenerFechaDisponibilidadTecnicos() {
    const ordenes = obtenerOrdenes();
    const tecnicos = obtenerTecnicos();
    
    // Obtener todas las fechas de finalización estimadas de servicios en proceso
    const fechasFinalizacion = [];
    
    ordenes.forEach(orden => {
        if (orden.estado === 'En Proceso' && orden.dias_entrega) {
            const fechaInicio = new Date(orden.fecha_inicio);
            const fechaFinalizacion = new Date(fechaInicio);
            fechaFinalizacion.setDate(fechaFinalizacion.getDate() + orden.dias_entrega);
            fechasFinalizacion.push(fechaFinalizacion);
        }
    });
    
    if (fechasFinalizacion.length === 0) {
        return null; // Hay técnicos disponibles ahora
    }
    
    // Retornar la fecha más próxima
    fechasFinalizacion.sort((a, b) => a - b);
    return fechasFinalizacion[0];
}

// Funciones para obtener datos
function obtenerServicios() {
    return JSON.parse(localStorage.getItem('servicios') || '[]');
}

// Obtener servicios por categoría
function obtenerServiciosPorCategoria(categoria) {
    const servicios = obtenerServicios();
    return servicios.filter(s => s.categoria === categoria);
}

// Obtener servicios de mantenimiento hardware
function obtenerServiciosMantenimientoHardware() {
    return obtenerServiciosPorCategoria('servicios').filter(s => s.subcategoria === 'mantenimiento-hardware');
}

// Obtener servicios de software correctivo
function obtenerServiciosSoftwareCorrectivo() {
    return obtenerServiciosPorCategoria('servicios').filter(s => s.subcategoria === 'software-correctivo');
}

// Obtener servicios preventivo de software
function obtenerServiciosPreventivoSoftware() {
    return obtenerServiciosPorCategoria('servicios').filter(s => s.subcategoria === 'preventivo-software');
}

// Obtener capacitaciones
function obtenerCapacitaciones() {
    return obtenerServiciosPorCategoria('capacitaciones');
}

// Obtener accesorios
function obtenerAccesorios() {
    return obtenerServiciosPorCategoria('accesorios');
}

// Verificar si un servicio es capacitación
function esCapacitacion(servicioId) {
    const servicio = obtenerServicios().find(s => s.id === servicioId);
    return servicio && servicio.categoria === 'capacitaciones';
}

function obtenerUsuarios() {
    return JSON.parse(localStorage.getItem('usuarios') || '[]');
}

function obtenerTecnicos() {
    return JSON.parse(localStorage.getItem('tecnicos') || '[]');
}

function obtenerClientes() {
    return JSON.parse(localStorage.getItem('clientes') || '[]');
}

function obtenerOrdenes() {
    return JSON.parse(localStorage.getItem('ordenes') || '[]');
}

// Funciones para guardar datos
function guardarUsuarios(usuarios) {
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

function guardarTecnicos(tecnicos) {
    localStorage.setItem('tecnicos', JSON.stringify(tecnicos));
}

function guardarClientes(clientes) {
    localStorage.setItem('clientes', JSON.stringify(clientes));
}

function guardarOrdenes(ordenes) {
    localStorage.setItem('ordenes', JSON.stringify(ordenes));
}

// Verificar si un técnico tiene un servicio activo
function tecnicoTieneServicioActivo(tecnicoId) {
    const ordenes = obtenerOrdenes();
    return ordenes.some(orden => 
        orden.tecnico_id === tecnicoId && 
        (orden.estado === 'Pendiente' || orden.estado === 'En Proceso')
    );
}

// Obtener servicio activo de un técnico
function obtenerServicioActivoTecnico(tecnicoId) {
    const ordenes = obtenerOrdenes();
    return ordenes.find(orden => 
        orden.tecnico_id === tecnicoId && 
        (orden.estado === 'Pendiente' || orden.estado === 'En Proceso')
    );
}

// Obtener técnicos disponibles (sin servicio activo)
function obtenerTecnicosDisponibles() {
    const tecnicos = obtenerTecnicos();
    return tecnicos.filter(t => !tecnicoTieneServicioActivo(t.id));
}

// Inicializar al cargar
inicializarDatos();

