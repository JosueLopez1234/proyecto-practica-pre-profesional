// Datos de la evaluación
const evaluacionData = {
    estudiante: 'Eduardo Josue López López',
    tutor: 'Ing. Patricia Quiroz',
    empresa: 'Empresa ElectroBriones',
    periodo: '09/10/2025 - 10/11/2025',
    criterios: {
        puntualidad: '10/10',
        cumplimiento: '9/10',
        responsabilidad: '10/10',
        trabajoEquipo: '9/10',
        observaciones: 'Buen desempeño y responsabilidad constante',
        calificacionFinal: '9.5/10'
    }
};

// Función para generar PDF
function generarPDFEvaluacion() {
    const btnGenerar = document.querySelector('.btn-generar-pdf-eval');
    
    // Añadir clase de carga
    btnGenerar.classList.add('generando');
    btnGenerar.textContent = 'Generando...';
    
    // Simular generación de PDF
    setTimeout(() => {
        console.log('Generando PDF de evaluación:', evaluacionData);
        
        // Remover clase de carga
        btnGenerar.classList.remove('generando');
        btnGenerar.innerHTML = '<img src="../imagenes/icono pdf.png" alt="PDF"> Generar PDF';
        
        // Mostrar mensaje de éxito
        const mensaje = document.getElementById('mensajePdfGenerado');
        mensaje.style.display = 'block';
        
        // Ocultar mensaje después de 3 segundos
        setTimeout(() => {
            mensaje.style.display = 'none';
        }, 3000);
        
        // En una implementación real, aquí se generaría y descargaría el PDF
        alert('PDF de evaluación generado exitosamente\n\nCalificación Final: ' + evaluacionData.criterios.calificacionFinal);
        
    }, 2000);
}

// Función para aplicar colores según la calificación
function aplicarColoresCalificacion() {
    const valores = document.querySelectorAll('.valor-evaluacion');
    
    valores.forEach(valor => {
        const texto = valor.textContent.trim();
        
        // Extraer la calificación numérica
        const match = texto.match(/(\d+\.?\d*)/);
        if (match) {
            const nota = parseFloat(match[1]);
            
            if (nota >= 9) {
                valor.classList.add('excelente');
            } else if (nota >= 7) {
                valor.classList.add('bueno');
            } else if (nota >= 5) {
                valor.classList.add('regular');
            } else {
                valor.classList.add('insuficiente');
            }
        }
    });
}

// Aplicar colores al cargar la página
window.addEventListener('load', aplicarColoresCalificacion);

// Función para imprimir directamente
function imprimirEvaluacion() {
    window.print();
}

// Atajo de teclado para generar PDF (Ctrl+P)
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        generarPDFEvaluacion();
    }
});

// Animación de entrada de los campos
window.addEventListener('load', function() {
    const campos = document.querySelectorAll('.campo-evaluacion');
    campos.forEach((campo, index) => {
        setTimeout(() => {
            campo.style.opacity = '0';
            campo.style.transform = 'translateY(20px)';
            campo.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                campo.style.opacity = '1';
                campo.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
});

// Función para calcular promedio (si fuera editable)
function calcularPromedio() {
    const puntualidad = parseFloat(document.querySelector('.campo-evaluacion:nth-child(1) .valor-evaluacion').textContent);
    const cumplimiento = parseFloat(document.querySelector('.campo-evaluacion:nth-child(2) .valor-evaluacion').textContent);
    const responsabilidad = parseFloat(document.querySelector('.campo-evaluacion:nth-child(3) .valor-evaluacion').textContent);
    const trabajoEquipo = parseFloat(document.querySelector('.campo-evaluacion:nth-child(4) .valor-evaluacion').textContent);
    
    const promedio = (puntualidad + cumplimiento + responsabilidad + trabajoEquipo) / 4;
    
    return promedio.toFixed(1);
}

// Mostrar estadísticas al hacer hover en calificación final
const calificacionFinal = document.querySelector('.calificacion-final .valor-evaluacion');
if (calificacionFinal) {
    calificacionFinal.addEventListener('mouseenter', function() {
        const promedio = calcularPromedio();
        console.log('Promedio calculado:', promedio);
    });
}