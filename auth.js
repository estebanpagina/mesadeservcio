// ============================================
// SISTEMA DE AUTENTICACIÓN
// ============================================

// Verificar si hay sesión activa
function verificarSesion() {
    const usuario = sessionStorage.getItem('usuario');
    if (usuario) {
        const userData = JSON.parse(usuario);
        redirigirSegunRol(userData.rol);
    }
}

// Redirigir según el rol
function redirigirSegunRol(rol) {
    if (rol === 'admin') {
        window.location.href = 'admin.html';
    } else if (rol === 'tecnico') {
        window.location.href = 'tecnico.html';
    } else {
        window.location.href = 'cliente.html';
    }
}

// Mostrar formulario
function mostrarFormulario(tipo) {
    document.querySelectorAll('.login-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.login-form').forEach(form => form.classList.remove('active'));
    
    if (tipo === 'login') {
        document.querySelectorAll('.login-tab')[0].classList.add('active');
        document.getElementById('formLogin').classList.add('active');
    } else {
        document.querySelectorAll('.login-tab')[1].classList.add('active');
        document.getElementById('formRegistro').classList.add('active');
    }
    
    ocultarMensajes();
}

// Iniciar sesión
function iniciarSesion(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const usuarios = obtenerUsuarios();
    const usuario = usuarios.find(u => u.email === email && u.password === password);

    if (usuario) {
        sessionStorage.setItem('usuario', JSON.stringify(usuario));
        mostrarMensaje('success', 'Login exitoso. Redirigiendo...');
        setTimeout(() => {
            redirigirSegunRol(usuario.rol);
        }, 500);
    } else {
        mostrarMensaje('error', 'Email o contraseña incorrectos');
    }
}

// Registrar usuario
function registrarUsuario(event) {
    event.preventDefault();
    
    const usuarios = obtenerUsuarios();
    const clientes = obtenerClientes();
    
    const nuevoUsuario = {
        id: usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value,
        nombre: document.getElementById('regNombre').value,
        apellido: document.getElementById('regApellido').value,
        cedula: document.getElementById('regCedula').value,
        telefono: document.getElementById('regTelefono').value || '',
        ciudad: document.getElementById('regCiudad').value || '',
        direccion: '',
        rol: 'cliente',
        fecha_registro: new Date().toISOString()
    };

    // Verificar si el email ya existe
    if (usuarios.some(u => u.email === nuevoUsuario.email)) {
        mostrarMensaje('error', 'El email ya está registrado');
        return;
    }

    // Verificar si la cédula ya existe
    if (usuarios.some(u => u.cedula === nuevoUsuario.cedula)) {
        mostrarMensaje('error', 'La cédula ya está registrada');
        return;
    }

    // Agregar usuario
    usuarios.push(nuevoUsuario);
    guardarUsuarios(usuarios);

    // Agregar cliente
    const nuevoCliente = {
        id: clientes.length > 0 ? Math.max(...clientes.map(c => c.id)) + 1 : 1,
        cedula: nuevoUsuario.cedula,
        nombre: nuevoUsuario.nombre,
        apellido: nuevoUsuario.apellido,
        nombre_completo: `${nuevoUsuario.nombre} ${nuevoUsuario.apellido}`,
        email: nuevoUsuario.email,
        telefono: nuevoUsuario.telefono,
        ciudad: nuevoUsuario.ciudad,
        direccion: nuevoUsuario.direccion,
        fecha_registro: new Date().toISOString()
    };
    clientes.push(nuevoCliente);
    guardarClientes(clientes);

    mostrarMensaje('success', 'Registro exitoso. Redirigiendo...');
    
    // Enviar correo de bienvenida
    if (typeof enviarCorreo !== 'undefined') {
        const correoHTML = correoBienvenida(nuevoCliente);
        enviarCorreo(nuevoCliente.email, nuevoCliente.nombre_completo, '¡Bienvenido a Mesa de Servicio!', correoHTML)
            .then(enviado => {
                if (enviado) {
                    console.log('Correo de bienvenida enviado');
                }
            });
    }
    
    setTimeout(() => {
        sessionStorage.setItem('usuario', JSON.stringify(nuevoUsuario));
        redirigirSegunRol('cliente');
    }, 1000);
}

// Mostrar mensaje
function mostrarMensaje(tipo, mensaje) {
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    
    if (tipo === 'error') {
        errorDiv.textContent = mensaje;
        errorDiv.classList.add('show');
        successDiv.classList.remove('show');
    } else {
        successDiv.textContent = mensaje;
        successDiv.classList.add('show');
        errorDiv.classList.remove('show');
    }
}

// Ocultar mensajes
function ocultarMensajes() {
    document.getElementById('errorMessage').classList.remove('show');
    document.getElementById('successMessage').classList.remove('show');
}

// Cerrar sesión
function cerrarSesion() {
    sessionStorage.removeItem('usuario');
    window.location.href = 'login.html';
}

// Verificar sesión al cargar
if (window.location.pathname.includes('login.html')) {
    verificarSesion();
}
