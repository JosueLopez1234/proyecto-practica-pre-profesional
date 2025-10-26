// Usuarios de prueba
const usuariosPrueba = {
    estudiante: {
        usuario: 'eduardo.lopez',
        password: '123abc',
        nombre: 'Eduardo Josue López López',
        tipo: 'estudiante'
    },
    tutor_academico: {
        usuario: 'patricia.quiroz',
        password: '123abc',
        nombre: 'Ing. Patricia Quiroz',
        tipo: 'tutor_academico'
    },
    tutor_empresarial: {
        usuario: 'carlos.mero',
        password: '123abc',
        nombre: 'Ing. Carlos Mero',
        tipo: 'tutor_empresarial'
    },
};

// Expresiones regulares
const regexUsuario = /^[a-zA-Z0-9._]{4,20}$/;
const regexPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

// Manejar envío del formulario
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const tipoUsuario = document.getElementById('tipoUsuario').value;
    const usuario = document.getElementById('usuario').value.trim();
    const password = document.getElementById('password').value;
    const recordarme = document.getElementById('recordarme').checked;
    
    // Validaciones básicas
    if (!tipoUsuario) {
        mostrarError('Por favor, selecciona un tipo de usuario');
        return;
    }
    if (!usuario || !password) {
        mostrarError('Por favor, completa todos los campos');
        return;
    }

    // Validación con expresiones regulares
    if (!regexUsuario.test(usuario)) {
        mostrarError('El usuario solo puede contener letras, números, puntos o guiones bajos (4-20 caracteres)');
        return;
    }
    if (!regexPassword.test(password)) {
        mostrarError('La contraseña debe tener al menos 6 caracteres e incluir letras y números');
        return;
    }

    // Mostrar estado de carga
    const btnLogin = document.querySelector('.btn-login');
    btnLogin.classList.add('loading');
    btnLogin.textContent = 'Verificando...';
    
    // Simular validación (en producción sería una llamada al servidor)
    setTimeout(() => {
        const usuarioValido = validarUsuario(tipoUsuario, usuario, password);
        
        btnLogin.classList.remove('loading');
        btnLogin.textContent = 'Ingresar';
        
        if (usuarioValido) {
            const sesion = {
                tipo: tipoUsuario,
                usuario: usuario,
                nombre: usuarioValido.nombre,
                fechaLogin: new Date().toISOString()
            };
            
            if (recordarme) {
                localStorage.setItem('sesion_uleam', JSON.stringify(sesion));
            } else {
                sessionStorage.setItem('sesion_uleam', JSON.stringify(sesion));
            }
            
            redirigirUsuario(tipoUsuario);
        } else {
            mostrarError('Usuario o contraseña incorrectos');
        }
    }, 1500);
});

// Validar usuario
function validarUsuario(tipo, usuario, password) {
    const usuarioData = usuariosPrueba[tipo];
    if (usuarioData && usuarioData.usuario === usuario && usuarioData.password === password) {
        return usuarioData;
    }
    return null;
}

// Redirigir según tipo de usuario
function redirigirUsuario(tipo) {
    const rutas = {
        estudiante: '../html estudiante/pagina principal.html', 
        tutor_academico: '../html tutor/tutor pagina.html',
        tutor_empresarial: '../html empresarial/pagina empresarial.html',
        administrador: '../html/admin/dashboard_admin.html'
    };

    const ruta = rutas[tipo] || '../html estudiante/pagina principal.html';

    document.body.innerHTML = `
        <div style="
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
            color: white;
            font-family: Arial, sans-serif;
            text-align: center;
        ">
            <div>
                <h1 style="font-size: 48px; margin-bottom: 20px;">✓</h1>
                <h2 style="font-size: 32px; margin-bottom: 10px;">¡Bienvenido!</h2>
                <p style="font-size: 18px;">Redirigiendo a tu panel...</p>
            </div>
        </div>
    `;
    setTimeout(() => { window.location.href = ruta; }, 1500);
}

// Mostrar mensaje de error
function mostrarError(mensaje) {
    const mensajeError = document.getElementById('mensajeError');
    mensajeError.querySelector('p').innerHTML = `
        <img src="../imagenes/icono x.png" alt="Error" 
             style="width: 20px; height: 20px; vertical-align: middle; margin-right: 8px;">
        ${mensaje}
    `;
    mensajeError.style.display = 'block';
    setTimeout(() => { mensajeError.style.display = 'none'; }, 3000);
}

// Mostrar/ocultar contraseña
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.toggle-password');
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.innerHTML = '<img src="../imagenes/ojo cerrado.png" alt="Ocultar" style="width: 20px; height: 20px;">';
        toggleBtn.title = 'Ocultar contraseña';
    } else {
        passwordInput.type = 'password';
        toggleBtn.innerHTML = '<img src="../imagenes/ojo abierto.png" alt="Mostrar" style="width: 20px; height: 20px;">';
        toggleBtn.title = 'Mostrar contraseña';
    }
}

function recuperarPassword() {
    alert('Funcionalidad de recuperación de contraseña\n\nEn producción, aquí se enviaría un correo de recuperación.');
}

function registrarse() {
    alert('Funcionalidad de registro\n\nContacta al administrador del sistema para crear una cuenta.');
}

window.addEventListener('load', function() {
    const sesion = localStorage.getItem('sesion_uleam') || sessionStorage.getItem('sesion_uleam');
    if (sesion) {
        const datos = JSON.parse(sesion);
        console.log('Sesión activa detectada:', datos);
    }
});

// Autocompletar para demo (SOLO PARA DESARROLLO)
document.getElementById('tipoUsuario').addEventListener('change', function() {
    const tipo = this.value;
    if (tipo && usuariosPrueba[tipo]) {
        document.getElementById('usuario').value = usuariosPrueba[tipo].usuario;
        document.getElementById('password').value = usuariosPrueba[tipo].password;
    }
});

