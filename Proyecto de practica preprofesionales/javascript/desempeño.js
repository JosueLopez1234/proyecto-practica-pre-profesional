// INFORME DE DESEMPEÑO - JAVASCRIPT

// Función para actualizar el informe con los filtros seleccionados
function actualizarInforme() {
    const periodo = document.getElementById('filtroPeriodo').value;
    const practicante = document.getElementById('filtroPracticante').value;
    const area = document.getElementById('filtroArea').value;

    console.log('Generando informe con filtros:', {
        periodo: periodo,
        practicante: practicante,
        area: area
    });

    // Simular actualización de datos
    alert(`Informe actualizado:\n\nPeriodo: ${getPeriodoTexto(periodo)}\nPracticante: ${getPracticanteTexto(practicante)}\nÁrea: ${getAreaTexto(area)}`);

}

// Función auxiliar para obtener texto del periodo
function getPeriodoTexto(valor) {
    const periodos = {
        'actual': 'Mes actual',
        'ultimo': 'Último mes',
        'trimestre': 'Último trimestre',
        'semestre': 'Último semestre',
        'anual': 'Año completo'
    };
    return periodos[valor] || valor;
}

// Función auxiliar para obtener texto del practicante
function getPracticanteTexto(valor) {
    const practicantes = {
        'todos': 'Todos los practicantes',
        'eduardo': 'Eduardo López',
        'andrea': 'Andrea Salazar',
        'jorge': 'Jorge Mendoza',
        'karla': 'Karla Vera'
    };
    return practicantes[valor] || valor;
}

// Función auxiliar para obtener texto del área
function getAreaTexto(valor) {
    const areas = {
        'todas': 'Todas las áreas',
        'mantenimiento': 'Mantenimiento',
        'soporte': 'Soporte Técnico',
        'instalaciones': 'Instalaciones',
        'calidad': 'Control de Calidad'
    };
    return areas[valor] || valor;
}

// Función para descargar el informe en PDF
function descargarPDF() {
    console.log('Descargando informe en PDF...');
    
    alert(' Descargando informe en PDF...\n\nEsta funcionalidad se conectará con el backend para generar el archivo PDF con todos los datos del informe.');
    
    // Aquí se conectaría con el backend
    // window.location.href = '/api/informe-desempeno/pdf';
}

// Función para exportar el informe a Excel
function descargarExcel() {
    console.log('Exportando informe a Excel...');
    
    alert(' Exportando a Excel...\n\nEsta funcionalidad se conectará con el backend para generar el archivo Excel con las tablas y gráficos.');
    
    // Aquí se conectaría con el backend
    // window.location.href = '/api/informe-desempeno/excel';
}

// Animación de las barras del gráfico al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página de informe de desempeño cargada');
    
    // Animar las barras del gráfico
    const barras = document.querySelectorAll('.barra-grafico');
    barras.forEach((barra, index) => {
        setTimeout(() => {
            barra.style.opacity = '0';
            barra.style.height = '0';
            
            setTimeout(() => {
                barra.style.transition = 'all 0.8s ease';
                barra.style.opacity = '1';
                barra.style.height = barra.getAttribute('data-height') || barra.style.height;
            }, 50);
        }, index * 100);
    });
});

// Guardar las alturas originales de las barras
window.addEventListener('load', function() {
    const barras = document.querySelectorAll('.barra-grafico');
    barras.forEach(barra => {
        if (!barra.hasAttribute('data-height')) {
            barra.setAttribute('data-height', barra.style.height);
        }
    });
});