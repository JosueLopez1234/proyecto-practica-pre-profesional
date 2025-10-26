const documentosTutor = [
    { estudiante: "Eduardo López", tipo: "Informe Parcial", fecha: "09/10/2025", estado: "aprobado" },
    { estudiante: "Ana Cedeño", tipo: "Carta Empresa", fecha: "10/10/2025", estado: "pendiente" },
    { estudiante: "Carlos Mero", tipo: "Evaluación Tutor", fecha: "11/10/2025", estado: "rechazado" }
];

// Cargar tabla
const tabla = document.getElementById("tablaDocumentosTutor");
documentosTutor.forEach((doc, i) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
        <td>${doc.estudiante}</td>
        <td>${doc.tipo}</td>
        <td>${doc.fecha}</td>
        <td><span class="estado ${doc.estado}">${doc.estado.charAt(0).toUpperCase() + doc.estado.slice(1)}</span></td>
        <td><button class="btn-accion" onclick="verDocumento(${i})">Revisar</button></td>
    `;
    tabla.appendChild(fila);
});

function verDocumento(index) {
    const doc = documentosTutor[index];
    const modal = document.getElementById("modalDocumento");
    document.getElementById("tituloDocumento").textContent = `${doc.tipo} - ${doc.estudiante}`;
    document.getElementById("documentoFrame").srcdoc = `
        <div style="padding:20px;font-family:sans-serif;">
            <h2>${doc.tipo}</h2>
            <p><strong>Estudiante:</strong> ${doc.estudiante}</p>
            <p><strong>Fecha:</strong> ${doc.fecha}</p>
            <hr>
            <p>Vista previa del documento...</p>
        </div>`;
    modal.style.display = "flex";
}

function cerrarModal() {
    document.getElementById("modalDocumento").style.display = "none";
}

function aprobarDocumento() {
    alert(" Documento aprobado correctamente");
    cerrarModal();
}

function rechazarDocumento() {
    alert(" Documento rechazado con observaciones");
    cerrarModal();
}

window.onclick = function(e) {
    const modal = document.getElementById("modalDocumento");
    if (e.target === modal) cerrarModal();
};
