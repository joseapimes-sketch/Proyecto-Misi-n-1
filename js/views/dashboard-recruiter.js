/**
 * Recruiter Dashboard View
 */
import { store } from '../store.js';
import { formatDate, formatCurrency, showToast } from '../utils.js';

export const RecruiterDashboardView = () => {
    const user = store.getCurrentUser();
    if (!user) return '<div class="p-20 text-center">Acceso no autorizado</div>';

    const myVacancies = store.getRecruiterVacancies(user.id);
    const allApplications = myVacancies.reduce((acc, v) => {
        return [...acc, ...store.getVacancyApplications(v.id).map(app => ({ ...app, job: v }))];
    }, []);

    return `
    <div class="container mx-auto px-6 py-12">
        <header class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h2 class="text-3xl font-bold mb-2">Panel Reclutador</h2>
                <p class="text-slate-400">Gestiona tus vacantes y encuentra al candidato ideal para <span class="text-white font-semibold">${user.company}</span>.</p>
            </div>
            <button id="btn-new-vacancy" class="btn btn-primary px-6 py-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Publicar Vacante
            </button>
        </header>

        <!-- Stats Bar -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div class="card p-6 bg-slate-800/50">
                <p class="text-slate-400 text-sm mb-1">Vacantes Activas</p>
                <div class="text-3xl font-bold">${myVacancies.filter(v => v.status === 'active').length}</div>
            </div>
            <div class="card p-6 bg-slate-800/50">
                <p class="text-slate-400 text-sm mb-1">Candidatos Totales</p>
                <div class="text-3xl font-bold">${allApplications.length}</div>
            </div>
            <div class="card p-6 bg-slate-800/50">
                <p class="text-slate-400 text-sm mb-1">Procesos Cerrados</p>
                <div class="text-3xl font-bold">${myVacancies.filter(v => v.status === 'closed').length}</div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <!-- Vacancies List -->
            <div class="lg:col-span-2 space-y-6">
                <h3 class="text-xl font-bold">Mis Vacantes</h3>
                <div class="space-y-4">
                    ${myVacancies.length > 0 ? myVacancies.map(v => `
                        <div class="card flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <div class="flex items-center gap-2 mb-1">
                                    <h4 class="font-bold">${v.title}</h4>
                                    <span class="text-xs text-slate-500">${v.code}</span>
                                </div>
                                <div class="text-sm text-slate-400 flex gap-4">
                                    <span>${v.city}</span>
                                    <span>${formatCurrency(v.salary)}</span>
                                    <span class="text-blue-500 font-medium">${store.getVacancyApplications(v.id).length} candidatos</span>
                                </div>
                            </div>
                            <div class="flex gap-2 w-full md:w-auto">
                                <button class="btn btn-secondary text-xs flex-1 manage-candidates" data-id="${v.id}">Ver Candidatos</button>
                                <button class="btn btn-outline text-xs px-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                                </button>
                            </div>
                        </div>
                    `).join('') : `
                        <div class="card p-20 text-center text-slate-500 italic">No has publicado ninguna vacante aún.</div>
                    `}
                </div>
            </div>

            <!-- Recent Applicants -->
            <div>
                <h3 class="text-xl font-bold mb-6">Candidatos Recientes</h3>
                <div class="space-y-4">
                    ${allApplications.length > 0 ? allApplications.slice(0, 5).map(app => `
                        <div class="card p-4 space-y-3">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">${app.seeker.full_name[0]}</div>
                                <div>
                                    <div class="font-bold text-sm">${app.seeker.full_name}</div>
                                    <div class="text-xs text-slate-500">${app.job.title}</div>
                                </div>
                            </div>
                            <div class="flex justify-between items-center text-[10px] pt-2 border-t border-slate-800">
                                <span class="badge ${getStatusBadge(app.status)}">${app.status}</span>
                                <button class="text-blue-500 hover:underline update-status-btn" data-id="${app.id}">Cambiar Estado</button>
                            </div>
                        </div>
                    `).join('') : `
                        <div class="text-center text-slate-500 text-sm py-10">Esperando postulantes...</div>
                    `}
                </div>
            </div>
        </div>
    </div>

    <!-- New Vacancy Modal (Virtual) -->
    <div id="vacancy-modal" class="hidden fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-6">
        <div class="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl p-8 shadow-2xl">
            <h3 class="text-2xl font-bold mb-6">Publicar Nueva Vacante</h3>
            <form id="vacancy-form" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="input-group md:col-span-2">
                    <label class="input-label">Título del Cargo</label>
                    <input type="text" name="title" class="input-field" required placeholder="Ej. Senior Frontend Developer">
                </div>
                <div class="input-group">
                    <label class="input-label">Ciudad</label>
                    <input type="text" name="city" class="input-field" required placeholder="Ej. Bogotá">
                </div>
                <div class="input-group">
                    <label class="input-label">Sector Laboral</label>
                    <select name="sector" class="input-field">
                        <option value="Tecnología">Tecnología</option>
                        <option value="Salud">Salud</option>
                        <option value="Educación">Educación</option>
                        <option value="Finanzas">Finanzas</option>
                        <option value="Construcción">Construcción</option>
                    </select>
                </div>
                <div class="input-group">
                    <label class="input-label">Salario Sugerido</label>
                    <input type="number" name="salary" class="input-field" required placeholder="0">
                </div>
                <div class="input-group">
                    <label class="input-label">Fecha Límite</label>
                    <input type="date" name="deadline" class="input-field" required>
                </div>
                <div class="input-group md:col-span-2">
                    <label class="input-label">Descripción</label>
                    <textarea name="description" class="input-field min-h-[120px]" required placeholder="Describe las responsabilidades y requisitos..."></textarea>
                </div>
                <div class="flex gap-4 md:col-span-2 pt-4">
                    <button type="button" id="close-modal" class="btn btn-secondary flex-1">Cancelar</button>
                    <button type="submit" class="btn btn-primary flex-1">Publicar Ahora</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Candidates Modal -->
    <div id="candidates-modal" class="hidden fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-6">
        <div class="bg-slate-900 border border-slate-800 w-full max-w-4xl rounded-2xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-2xl font-bold">Candidatos Postulados</h3>
                <button id="close-candidates" class="p-2 hover:bg-slate-800 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
            </div>
            <div id="candidates-list-modal" class="space-y-4">
                <!-- Injected via JS -->
            </div>
        </div>
    </div>
    `;
};

const getStatusBadge = (status) => {
    switch (status) {
        case 'Enviada': return 'badge-blue';
        case 'En revisión': return 'badge-purple';
        case 'Entrevista': return 'badge-yellow';
        case 'Finalista': return 'badge-indigo';
        case 'Seleccionado': return 'badge-green';
        case 'No seleccionado': return 'badge-red';
        default: return 'badge-blue';
    }
};

export const initRecruiterDashboardEvents = () => {
    const modal = document.getElementById('vacancy-modal');
    const btnNew = document.getElementById('btn-new-vacancy');
    const btnClose = document.getElementById('close-modal');
    const form = document.getElementById('vacancy-form');
    
    const candidatesModal = document.getElementById('candidates-modal');
    const candidatesList = document.getElementById('candidates-list-modal');
    const btnCloseCandidates = document.getElementById('close-candidates');

    if (btnNew) btnNew.onclick = () => modal.classList.remove('hidden');
    if (btnClose) btnClose.onclick = () => modal.classList.add('hidden');
    if (btnCloseCandidates) btnCloseCandidates.onclick = () => candidatesModal.classList.add('hidden');

    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            const user = store.getCurrentUser();
            const data = Object.fromEntries(new FormData(form).entries());
            
            store.addVacancy({
                ...data,
                company: user.company,
                salary: parseFloat(data.salary)
            });

            showToast('¡Vacante publicada con éxito!');
            modal.classList.add('hidden');
            window.location.reload();
        };
    }

    // Manage Candidates
    document.querySelectorAll('.manage-candidates').forEach(btn => {
        btn.onclick = () => {
            const vacancyId = btn.dataset.id;
            const applications = store.getVacancyApplications(vacancyId);
            
            candidatesModal.classList.remove('hidden');
            
            if (applications.length === 0) {
                candidatesList.innerHTML = '<div class="text-center py-20 text-slate-500">Aún no hay postulantes para esta vacante.</div>';
                return;
            }

            candidatesList.innerHTML = applications.map(app => `
                <div class="card bg-slate-800/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center font-bold text-xl">${app.seeker.full_name[0]}</div>
                        <div>
                            <div class="font-bold">${app.seeker.full_name}</div>
                            <div class="text-sm text-slate-400">${app.seeker.profession} • ${app.seeker.email}</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4 w-full md:w-auto">
                        <a href="#" class="text-blue-500 text-sm hover:underline flex items-center gap-2">
                             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                             Descargar CV
                        </a>
                        <select class="input-field py-2 text-xs status-selector" data-id="${app.id}">
                            <option value="Enviada" ${app.status === 'Enviada' ? 'selected' : ''}>Enviada</option>
                            <option value="En revisión" ${app.status === 'En revisión' ? 'selected' : ''}>En revisión</option>
                            <option value="Entrevista" ${app.status === 'Entrevista' ? 'selected' : ''}>Entrevista</option>
                            <option value="Finalista" ${app.status === 'Finalista' ? 'selected' : ''}>Finalista</option>
                            <option value="Seleccionado" ${app.status === 'Seleccionado' ? 'selected' : ''}>Seleccionado</option>
                            <option value="No seleccionado" ${app.status === 'No seleccionado' ? 'selected' : ''}>No seleccionado</option>
                        </select>
                    </div>
                </div>
            `).join('');

            // Bind status change
            document.querySelectorAll('.status-selector').forEach(select => {
                select.onchange = () => {
                    store.updateApplicationStatus(select.dataset.id, select.value);
                    showToast('Estado actualizado correctamente.');
                };
            });
        };
    });
};
