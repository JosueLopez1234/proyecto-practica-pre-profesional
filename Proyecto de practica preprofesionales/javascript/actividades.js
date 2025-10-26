// Esperar a que el DOM cargue completamente
document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("formActividad");
    const mensajeExito = document.getElementById("mensajeExito");

    // Expresiones regulares
    const regexTitulo = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,()-]{5,100}$/; // título: 5 a 100 caracteres
    const regexDescripcion = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,;:()'"-]{10,500}$/; // descripción: 10 a 500 caracteres
    const regexCompetencias = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,;:()'"-]{0,300}$/; // opcional
    const regexObservaciones = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,;:()'"-]{0,300}$/; // opcional
    const regexHoras = /^(?:[1-9]|1[0-2])$/; // solo números del 1 al 12

    formulario.addEventListener("submit", function (e) {
        e.preventDefault(); // evita envío automático

        // Capturar valores
        const practicante = document.getElementById("practicante").value.trim();
        const fecha = document.getElementById("fecha").value.trim();
        const horas = document.getElementById("horas").value.trim();
        const horaInicio = document.getElementById("horaInicio").value.trim();
        const horaFin = document.getElementById("horaFin").value.trim();
        const area = document.getElementById("area").value.trim();
        const tipoActividad = document.getElementById("tipoActividad").value.trim();
        const titulo = document.getElementById("titulo").value.trim();
        const descripcion = document.getElementById("descripcion").value.trim();
        const competencias = document.getElementById("competencias").value.trim();
        const observaciones = document.getElementById("observaciones").value.trim();

        // 🔹 Validaciones obligatorias
        if (!practicante) {
            alert(" Debes seleccionar un practicante.");
            return;
        }

        if (!fecha) {
            alert(" La fecha es obligatoria.");
            return;
        }

        if (!regexHoras.test(horas)) {
            alert(" Las horas deben ser un número entero entre 1 y 12.");
            return;
        }

        if (!horaInicio || !horaFin) {
            alert(" Debes ingresar la hora de inicio y fin.");
            return;
        }

        // Validar que horaFin sea posterior a horaInicio
        if (horaInicio >= horaFin) {
            alert(" La hora de fin debe ser posterior a la hora de inicio.");
            return;
        }

        if (!area) {
            alert(" Debes seleccionar un área de trabajo.");
            return;
        }

        if (!tipoActividad) {
            alert(" Debes seleccionar el tipo de actividad.");
            return;
        }

        if (!regexTitulo.test(titulo)) {
            alert(" El título debe tener entre 5 y 100 caracteres, solo letras, números y signos básicos.");
            return;
        }

        if (!regexDescripcion.test(descripcion)) {
            alert(" La descripción debe tener entre 10 y 500 caracteres, sin caracteres especiales no permitidos.");
            return;
        }

        if (competencias && !regexCompetencias.test(competencias)) {
            alert(" Las competencias contienen caracteres no válidos o son demasiado largas (máx. 300).");
            return;
        }

        if (observaciones && !regexObservaciones.test(observaciones)) {
            alert(" Las observaciones contienen caracteres no válidos o son demasiado largas (máx. 300).");
            return;
        }

        //  Si todo está correcto
        mensajeExito.style.display = "block";

        // Limpiar el formulario después de registrar
        formulario.reset();

        // Ocultar mensaje de éxito después de 4 segundos
        setTimeout(() => {
            mensajeExito.style.display = "none";
        }, 4000);
    });

    // 🔹 Bloquear valores mayores a 12 en tiempo real
    const inputHoras = document.getElementById("horas");
    inputHoras.addEventListener("input", function () {
        if (parseInt(this.value) > 12) {
            this.value = 12;
        } else if (parseInt(this.value) < 1) {
            this.value = 1;
        }
    });
});
