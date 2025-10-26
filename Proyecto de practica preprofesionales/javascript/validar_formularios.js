// Esperar a que el DOM cargue completamente
document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("formularioActividad");
    const evidenciaInput = document.getElementById("evidencia");
    const nombreArchivo = document.getElementById("nombre-archivo");
    const mensajeConfirmacion = document.getElementById("mensajeConfirmacion");

    // Mostrar nombre del archivo seleccionado
    evidenciaInput.addEventListener("change", function () {
        if (evidenciaInput.files.length > 0) {
            nombreArchivo.textContent = evidenciaInput.files[0].name;
        } else {
            nombreArchivo.textContent = "";
        }
    });

    // Expresiones regulares
    const regexActividad = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,()-]{5,100}$/; // Letras, números y signos básicos (5 a 100 caracteres)
    const regexDescripcion = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,;:()'"-]{10,500}$/; // Texto largo con puntuación básica
    const regexHoras = /^(?:[1-9]|1[0-2])$/; // Solo números del 1 al 12

    formulario.addEventListener("submit", function (e) {
        e.preventDefault(); // Evita el envío automático

        const fecha = document.getElementById("fecha").value.trim();
        const actividad = document.getElementById("actividad").value.trim();
        const descripcion = document.getElementById("descripcion").value.trim();
        const horas = document.getElementById("horas").value.trim();
        const evidencia = evidenciaInput.value;

        // Validaciones
        if (!fecha) {
            alert("La fecha es obligatoria.");
            return;
        }

        if (!regexActividad.test(actividad)) {
            alert(" La actividad debe tener entre 5 y 100 caracteres, solo letras, números y signos básicos.");
            return;
        }

        if (!regexDescripcion.test(descripcion)) {
            alert(" La descripción debe tener entre 10 y 500 caracteres, sin caracteres especiales extraños.");
            return;
        }

        if (!regexHoras.test(horas)) {
            alert(" Las horas deben ser un número entero entre 1 y 12.");
            return;
        }

        if (!evidencia) {
            alert("Debes subir un archivo de evidencia (PDF o imagen).");
            return;
        }

        const extension = evidencia.split('.').pop().toLowerCase();
        if (!["pdf", "jpg", "jpeg", "png"].includes(extension)) {
            alert(" Solo se permiten archivos PDF, JPG, JPEG o PNG.");
            return;
        }

        // Si todo es correcto
        mensajeConfirmacion.style.display = "block";

        // Limpiar formulario después de registrar
        formulario.reset();
        nombreArchivo.textContent = "";
        setTimeout(() => (mensajeConfirmacion.style.display = "none"), 4000);
    });
});

// Función para cancelar
function cancelarFormulario() {
    if (confirm("¿Estás seguro de que deseas cancelar el registro?")) {
        document.getElementById("formularioActividad").reset();
        document.getElementById("nombre-archivo").textContent = "";
        document.getElementById("mensajeConfirmacion").style.display = "none";
    }
}
