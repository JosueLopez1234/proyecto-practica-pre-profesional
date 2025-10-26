// === Manejo del archivo adjunto ===
document.getElementById("archivoAdjunto").addEventListener("change", function() {
    const fileName = this.files[0] ? this.files[0].name : "";
    document.getElementById("archivoSeleccionado").innerText = 
        fileName ? ` Archivo seleccionado: ${fileName}` : "";
});

// === Función para limpiar el formulario ===
function limpiarFormulario() {
    document.getElementById("formularioComunicacion").reset();
    document.getElementById("mensajeExito").style.display = "none";
    document.getElementById("archivoSeleccionado").innerText = "";
}

// === Función para enviar a todos los estudiantes ===
function enviarATodos() {
    const destinatario = document.getElementById('destinatario');
    destinatario.value = 'todos@gmail.com';
    destinatario.style.fontWeight = 'bold';
    destinatario.style.color = '#e74c3c';
    alert('Mensaje configurado para enviarse a todos los estudiantes.');
}

// === Validación del formulario ===
document.getElementById("formularioComunicacion").addEventListener("submit", function(e) {
    e.preventDefault();

    const destinatario = document.getElementById("destinatario");
    const asunto = document.getElementById("asunto");
    const mensaje = document.getElementById("mensaje");
    const archivo = document.getElementById("archivoAdjunto");
    const mensajeExito = document.getElementById("mensajeExito");

    // --- Expresiones Regulares ---
    const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/; // correo general
    const regexAsunto = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,;:!?()-]{3,60}$/; // letras, números y signos básicos
    const regexMensaje = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,;:!?()'"%-]{10,500}$/; // cuerpo del mensaje
    const regexArchivo = /\.(pdf|doc|docx|jpg|jpeg|png)$/i; // tipos válidos de archivo

    // --- Validaciones ---
    if (destinatario.value === "") {
        alert(" Debe seleccionar un destinatario.");
        destinatario.focus();
        return;
    }

    if (!regexCorreo.test(destinatario.value) && destinatario.value !== "todos@gmail.com") {
        alert(" Ingrese un correo válido (por ejemplo: usuario@uleam.edu.ec).");
        destinatario.focus();
        return;
    }

    if (!regexAsunto.test(asunto.value.trim())) {
        alert(" El asunto solo puede contener letras, números y signos básicos (mínimo 3 caracteres).");
        asunto.focus();
        return;
    }

    if (!regexMensaje.test(mensaje.value.trim())) {
        alert(" El mensaje debe tener entre 10 y 500 caracteres, sin símbolos no permitidos.");
        mensaje.focus();
        return;
    }

    if (archivo.value && !regexArchivo.test(archivo.value)) {
        alert(" El archivo adjunto debe ser PDF, DOC, DOCX, JPG, JPEG o PNG.");
        archivo.value = "";
        return;
    }

    // --- Si todo es correcto ---
    mensajeExito.style.display = "block";
    setTimeout(() => mensajeExito.style.display = "none", 4000);
    e.target.reset();
    document.getElementById("archivoSeleccionado").innerText = "";
});
