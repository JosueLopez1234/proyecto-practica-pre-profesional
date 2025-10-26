// Datos de los documentos
const documentos = [
    {
        id: 'informe-parcial',
        tipo: 'Informe Parcial',
        estado: 'aprobado',
        fecha: '09/10/2025',
        url: '../documentos/informe_parcial.pdf'
    },
    {
        id: 'carta-empresa',
        tipo: 'Carta Empresa',
        estado: 'pendiente',
        fecha: '10/10/2025',
        url: '../documentos/carta_empresa.pdf'
    },
    {
        id: 'evaluacion-tutor',
        tipo: 'Evaluacion Tutor',
        estado: 'aprobado',
        fecha: '11/10/2025',
        url: '../documentos/evaluacion_tutor.pdf'
    }
];

// Función para ver documento
function verDocumento(documentoId) {
    const documento = documentos.find(doc => doc.id === documentoId);
    
    if (!documento) {
        alert('Documento no encontrado');
        return;
    }
    
    // Mostrar modal
    const modal = document.getElementById('modalDocumento');
    const titulo = document.getElementById('tituloDocumento');
    const frame = document.getElementById('documentoFrame');
    
    titulo.textContent = documento.tipo;
    
    // Simular carga de documento
    frame.src = 'about:blank';
    
    setTimeout(() => {
        // En una implementación real, aquí se cargaría el PDF
        frame.srcdoc = `
            <div style="padding: 20px; font-family: Arial, sans-serif;">
                <h2>${documento.tipo}</h2>
                <p><strong>Estado:</strong> ${documento.estado}</p>
                <p><strong>Fecha:</strong> ${documento.fecha}</p>
                <p><strong>Estudiante:</strong> Eduardo Josue López López</p>
                <hr>
                <p>Vista previa del documento...</p>
                <p style="color: #666; font-style: italic;">
                    En una implementación real, aquí se mostraría el contenido del PDF.
                </p>
            </div>
        `;
    }, 300);
    
    modal.style.display = 'flex';
    
    // Guardar ID del documento actual para descarga
    modal.dataset.documentoActual = documentoId;
}

// Función para cerrar modal
function cerrarModal() {
    const modal = document.getElementById('modalDocumento');
    modal.style.display = 'none';
}

// Función para descargar documento
function descargarDocumento() {
    const modal = document.getElementById('modalDocumento');
    const documentoId = modal.dataset.documentoActual;
    const documento = documentos.find(doc => doc.id === documentoId);
    
    if (documento) {
        console.log('Descargando:', documento);
        
        // En una implementación real, aquí se descargaría el archivo
        alert(`Descargando: ${documento.tipo}\nFecha: ${documento.fecha}`);
        
        // Simulación de descarga
        // window.open(documento.url, '_blank');
    }
}

// Cerrar modal al hacer clic fuera de él
window.onclick = function(event) {
    const modal = document.getElementById('modalDocumento');
    if (event.target === modal) {
        cerrarModal();
    }
}

// Función para filtrar documentos por estado
function filtrarPorEstado(estado) {
    const filas = document.querySelectorAll('.tabla-documentos tbody tr');
    
    filas.forEach(fila => {
        const estadoElemento = fila.querySelector('.estado');
        
        if (estado === 'todos' || estadoElemento.textContent.toLowerCase().includes(estado)) {
            fila.style.display = '';
        } else {
            fila.style.display = 'none';
        }
    });
}

// Función para buscar documentos
function buscarDocumento(termino) {
    const filas = document.querySelectorAll('.tabla-documentos tbody tr');
    const terminoLower = termino.toLowerCase();
    
    filas.forEach(fila => {
        const tipo = fila.cells[0].textContent.toLowerCase();
        const fecha = fila.cells[2].textContent.toLowerCase();
        
        if (tipo.includes(terminoLower) || fecha.includes(terminoLower)) {
            fila.style.display = '';
        } else {
            fila.style.display = 'none';
        }
    });
}

// Animación de entrada de las filas
window.addEventListener('load', function() {
    const filas = document.querySelectorAll('.tabla-documentos tbody tr');
    
    filas.forEach((fila, index) => {
        fila.style.opacity = '0';
        fila.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            fila.style.transition = 'all 0.5s ease';
            fila.style.opacity = '1';
            fila.style.transform = 'translateX(0)';
        }, index * 150);
    });
});

// Atajo de teclado ESC para cerrar modal
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        cerrarModal();
    }
});