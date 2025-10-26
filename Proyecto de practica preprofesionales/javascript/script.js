const modalData = {
    registrar: {
        title: 'Registrar Actividad',
        text: 'Aquí podrás registrar las actividades realizadas durante tus prácticas pre-profesionales. Incluye fecha, descripción de la actividad y horas trabajadas.'
    },
    documentos: {
        title: 'Ver Documentos',
        text: 'Accede a todos los documentos relacionados con tus prácticas: contratos, reportes, certificados y evaluaciones.'
    },
    comunicaciones: {
        title: 'Comunicaciones',
        text: 'Mantente en contacto con tu tutor académico y tutor empresarial. Revisa mensajes, notificaciones y avisos importantes.'
    },
    evaluaciones: {
        title: 'Evaluaciones',
        text: 'Consulta las evaluaciones de desempeño realizadas por tus tutores. Revisa tus calificaciones y retroalimentación.'
    }
};

function openModal(type) {
    const modal = document.getElementById('modal');
    const data = modalData[type];
    
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalText').textContent = data.text;
    
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

window.onclick = function(e) {
    const modal = document.getElementById('modal');
    if (e.target === modal) {
        closeModal();
    }
}

window.onload = function() {
    setTimeout(() => {
        document.getElementById('progressFill').style.width = '50%';
    }, 300);
}