function calcularPromedio() {
    const regexNumero = /^(10(\.0)?|[0-9](\.[0-9])?)$/; // Acepta del 0 al 10, con opcional decimal .0
    const inputs = document.querySelectorAll('.input-evaluacion[type="number"]');
    const calificacionFinal = document.getElementById('calificacionFinal');
    let total = 0;
    let valido = true;

    inputs.forEach(input => {
        const valor = input.value.trim();
        if (!regexNumero.test(valor)) {
            input.style.borderColor = 'red';
            valido = false;
        } else {
            input.style.borderColor = '';
            total += parseFloat(valor);
        }
    });

    if (!valido) {
        alert('Las calificaciones deben estar entre 0 y 10 (ej: 8 o 9.5)');
        return;
    }

    const promedio = (total / inputs.length).toFixed(1);
    calificacionFinal.value = `${promedio}/10`;
    alert(`Promedio calculado: ${promedio}/10`);
}

function generarPDFEvaluacion() {
    const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,60}$/;
    const regexTexto = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9.,;:!¡¿?()\s]{5,300}$/;
    const regexNumero = /^(10(\.0)?|[0-9](\.[0-9])?)$/;

    const nombreEstudiante = document.querySelector('.input-evaluacion[type="text"]');
    const observaciones = document.querySelector('textarea.input-evaluacion');
    const calificacionFinal = document.getElementById('calificacionFinal');
    const inputs = document.querySelectorAll('.input-evaluacion[type="number"]');

    // Validar nombre
    if (!regexNombre.test(nombreEstudiante.value.trim())) {
        alert('Ingrese un nombre válido (solo letras y espacios, mínimo 3 caracteres).');
        nombreEstudiante.focus();
        return;
    }

    // Validar calificaciones
    for (let input of inputs) {
        if (!regexNumero.test(input.value.trim())) {
            alert('Todas las calificaciones deben ser números válidos entre 0 y 10.');
            input.focus();
            return;
        }
    }

    // Validar observaciones
    if (!regexTexto.test(observaciones.value.trim())) {
        alert('Las observaciones deben contener al menos 5 caracteres válidos.');
        observaciones.focus();
        return;
    }

    // Validar promedio
    if (calificacionFinal.value.trim() === '') {
        alert('Por favor, calcule el promedio antes de generar el PDF.');
        return;
    }

    // Mostrar mensaje de éxito
    document.getElementById('mensajePdfGenerado').style.display = 'block';
    setTimeout(() => {
        document.getElementById('mensajePdfGenerado').style.display = 'none';
    }, 3000);
}

// Validación en tiempo real de los campos numéricos
document.addEventListener('DOMContentLoaded', function() {
    const regexNumero = /^(10(\.0)?|[0-9](\.[0-9])?)$/;
    const inputsNumero = document.querySelectorAll('.input-evaluacion[type="number"]');

    inputsNumero.forEach(input => {
        input.addEventListener('input', function() {
            if (!regexNumero.test(this.value)) {
                this.style.borderColor = 'red';
            } else {
                this.style.borderColor = '';
            }
        });
    });
});
