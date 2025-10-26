function showStudentDetails(nombre) {
            const modal = document.getElementById('modal');
            const modalTitle = document.getElementById('modalTitle');
            const modalText = document.getElementById('modalText');
            
            modalTitle.textContent = nombre;
            modalText.innerHTML = `
                <p><strong>Practicante:</strong> ${nombre}</p>
                <p><strong>Empresa:</strong> ElectroBriones</p>
                <p><strong>Supervisor directo:</strong> Ing. Carlos Mero</p>
                <br>
                <p>Desde aquí puedes:</p>
                <ul style="list-style: none; padding-left: 0;">
                    <li> Registrar actividades realizadas</li>
                    <li> Evaluar su desempeño</li>
                    <li> Enviar comentarios al tutor académico</li>
                    <li> Ver historial de actividades</li>
                </ul>
            `;
            
            modal.classList.add('active');
        }

        function closeModal() {
            document.getElementById('modal').classList.remove('active');
        }