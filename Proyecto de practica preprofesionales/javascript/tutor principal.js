
        // Datos de estudiantes
        const estudiantes = [
            {
                nombre: "Eduardo Josue López López",
                iniciales: "EL",
                empresa: "Empresa ElectroBriones",
                horasCumplidas: 120,
                horasTotales: 240,
                progreso: 50
            },
            {
                nombre: "María Fernanda García",
                iniciales: "MG",
                empresa: "Empresa TechSolutions",
                horasCumplidas: 180,
                horasTotales: 240,
                progreso: 75
            },
            {
                nombre: "Carlos Andrés Moreira",
                iniciales: "CM",
                empresa: "Empresa DataCorp",
                horasCumplidas: 60,
                horasTotales: 240,
                progreso: 25
            },
            {
                nombre: "Ana Patricia Cedeño",
                iniciales: "AC",
                empresa: "Empresa InnovaLab",
                horasCumplidas: 200,
                horasTotales: 240,
                progreso: 83
            }
        ];

        // Datos de actividades
        const actividades = [
            {
                icono: "",
                titulo: "Eduardo López registró nueva actividad",
                fecha: "Lunes, 13 de octubre 2025 - 10:30 AM"
            },
            {
                icono: "",
                titulo: "María García completó evaluación mensual",
                fecha: "Domingo, 12 de octubre 2025 - 4:15 PM"
            },
            {
                icono: "",
                titulo: "Carlos Moreira subió nuevo documento",
                fecha: "Sábado, 11 de octubre 2025 - 2:00 PM"
            }
        ];

        // Renderizar estudiantes
        function renderEstudiantes() {
            const grid = document.getElementById('studentsGrid');
            grid.innerHTML = estudiantes.map(estudiante => `
                <div class="student-card" onclick="showStudentDetails('${estudiante.nombre}')">
                    <div class="student-header">
                        <div class="student-avatar">${estudiante.iniciales}</div>
                        <div class="student-info">
                            <h4>${estudiante.nombre}</h4>
                            <p>${estudiante.empresa}</p>
                        </div>
                    </div>
                    <div class="student-details">
                        <div class="detail-item">
                            <div class="detail-label">Horas</div>
                            <div class="detail-value">${estudiante.horasCumplidas}/${estudiante.horasTotales}</div>
                        </div>
                        <div class="detail-item">
                            <div class="detail-label">Progreso</div>
                            <div class="detail-value">${estudiante.progreso}%</div>
                        </div>
                    </div>
                    <div class="progress-mini">
                        <div class="progress-mini-fill" style="width: ${estudiante.progreso}%"></div>
                    </div>
                </div>
            `).join('');
        }

        // Renderizar actividades
        function renderActividades() {
            const list = document.getElementById('activitiesList');
            list.innerHTML = actividades.map(actividad => `
                <div class="activity-item">
                    <div class="activity-icon">${actividad.icono}</div>
                    <div class="activity-content">
                        <div class="activity-title">${actividad.titulo}</div>
                        <div class="activity-date">${actividad.fecha}</div>
                    </div>
                </div>
            `).join('');
        }

        // Mostrar detalles del estudiante
        function showStudentDetails(nombre) {
            const estudiante = estudiantes.find(e => e.nombre === nombre);
            if (estudiante) {
                const modal = document.getElementById('modal');
                document.getElementById('modalTitle').textContent = estudiante.nombre;
                document.getElementById('modalText').innerHTML = `
                    <p><strong>Empresa:</strong> ${estudiante.empresa}</p>
                    <p><strong>Horas completadas:</strong> ${estudiante.horasCumplidas}/${estudiante.horasTotales}</p>
                    <p><strong>Progreso:</strong> ${estudiante.progreso}%</p>
                    <br>
                    <p>Aquí podrás ver todas las actividades, evaluaciones y documentos del estudiante.</p>
                `;
                modal.classList.add('active');
            }
        }

        // Cerrar modal
        function closeModal() {
            document.getElementById('modal').classList.remove('active');
        }

        // Inicializar al cargar
        document.addEventListener('DOMContentLoaded', function() {
            renderEstudiantes();
            renderActividades();
        });
