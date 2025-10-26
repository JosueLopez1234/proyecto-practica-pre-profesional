const regexResumen = /^[a-zA-ZÁÉÍÓÚáéíóúÑñ0-9.,\s]+$/;

    function generarPDF() {
        const resumen = document.getElementById('resumenFinal').value.trim();
        const btnGenerar = document.querySelector('.btn-generar-pdf-eval');

        // Validación: campo vacío
        if (!resumen) {
            alert('Por favor, escribe un resumen final antes de generar el PDF');
            document.getElementById('resumenFinal').focus();
            return;
        }

        // Validación: caracteres permitidos
        if (!regexResumen.test(resumen)) {
            alert('El resumen contiene caracteres no permitidos. Solo se aceptan letras, números, puntos, comas y espacios.');
            document.getElementById('resumenFinal').focus();
            return;
        }

        // Validación: mínimo de palabras (10)
        const palabras = resumen.split(/\s+/).filter(p => p.length > 0);
        if (palabras.length < 10) {
            alert('El resumen debe contener al menos 10 palabras.');
            return;
        }

        // Estado de carga
        btnGenerar.disabled = true;
        btnGenerar.innerHTML = '<img src="../imagenes/icono pdf.png" alt="PDF"> Generando...';

        setTimeout(() => {
            console.log('Generando PDF con los siguientes datos:');
            console.log({
                empresa: 'Empresa ElectroBriones',
                tutor: 'Ing. Patricia Quiroz',
                fechaInicio: '09/10/2025',
                fechaFin: '10/11/2025',
                totalHoras: '240 horas',
                resumen: resumen,
                estudiante: 'Eduardo Josue López López',
                fecha: new Date().toLocaleDateString()
            });

            btnGenerar.disabled = false;
            btnGenerar.innerHTML = '<img src="../imagenes/icono pdf.png" alt="PDF"> Generar PDF';
            limpiarBorrador();

            const mensajeExito = document.getElementById('mensajeExitoReporte');
            mensajeExito.style.display = 'block';

            setTimeout(() => {
                mensajeExito.style.display = 'none';
            }, 3000);

            alert('PDF generado exitosamente\n\n(En una implementación real, el archivo se descargaría automáticamente.)');
        }, 2000);
    }

    function cancelarReporte() {
        const resumen = document.getElementById('resumenFinal').value.trim();
        if (resumen) {
            if (confirm('¿Estás seguro de que deseas cancelar? Se perderá el resumen escrito.')) {
                document.getElementById('resumenFinal').value = '';
                limpiarBorrador();
                window.location.href = 'pagina_principal.html';
            }
        } else {
            window.location.href = 'pagina_principal.html';
        }
    }

    // Autosave (localStorage)
    const resumenTextarea = document.getElementById('resumenFinal');
    const STORAGE_KEY = 'reporte_resumen_draft';

    window.addEventListener('load', function() {
        const borrador = localStorage.getItem(STORAGE_KEY);
        if (borrador) {
            resumenTextarea.value = borrador;
            console.log('Borrador recuperado');
        }
    });

    setInterval(function() {
        const texto = resumenTextarea.value.trim();
        if (texto) {
            localStorage.setItem(STORAGE_KEY, texto);
            console.log('Borrador guardado automáticamente');
        }
    }, 5000);

    function limpiarBorrador() {
        localStorage.removeItem(STORAGE_KEY);
        console.log('Borrador eliminado');
    }

    resumenTextarea.addEventListener('input', function() {
        const palabras = this.value.trim().split(/\s+/).filter(p => p.length > 0).length;
        console.log(`Palabras escritas: ${palabras}`);
    });

    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            generarPDF();
        }
    });