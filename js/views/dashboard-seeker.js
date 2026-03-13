/**
 * Seeker Dashboard View
 */
import { store } from '../store.js';
import { formatCurrency, formatDate, showToast } from '../utils.js';

export const SeekerDashboardView = () => {
    const user = store.getCurrentUser();
    if (!user) return '<div class="p-20 text-center">Acceso no autorizado</div>';

    const applications = store.getSeekerApplications(user.id);
    const recommended = getRecommendations(user);

    return `
    <div class="container mx-auto px-6 py-12">
        <header class="mb-12">
            <h2 class="text-3xl font-bold mb-2">Panel de Control</h2>
            <p class="text-slate-400">Bienvenido de nuevo, <span class="text-white font-semibold">${user.full_name}</span>. Gestiona tu carrera profesional.</p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div class="card p-6 bg-blue-600/10 border-blue-500/20">
                <p class="text-slate-400 text-sm font-semibold mb-1">POSTULACIONES</p>
                <div class="text-3xl font-bold">${applications.length}</div>
            </div>
            <div class="card p-6 bg-green-600/10 border-green-500/20">
                <p class="text-slate-400 text-sm font-semibold mb-1">EN REVISIÓN</p>
                <div class="text-3xl font-bold">${applications.filter(a => a.status === 'En revisión').length}</div>
            </div>
            <div class="card p-6 bg-purple-600/10 border-purple-500/20">
                <p class="text-slate-400 text-sm font-semibold mb-1">RECOMENTADAS</p>
                <div class="text-3xl font-bold">${recommended.length}</div>
            </div>
            <div class="card p-6 bg-slate-800/50">
                <p class="text-slate-400 text-sm font-semibold mb-1">PERFIL COMPLETADO</p>
                <div class="text-3xl font-bold text-blue-500">85%</div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <!-- Recommendations Section -->
            <div class="lg:col-span-2 space-y-8">
                <div>
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-xl font-bold">Recomendado para ti</h3>
                        <button class="text-sm text-blue-500 hover:text-blue-400 font-semibold" data-link="jobs">Ver todo</button>
                    </div>
                    
                    <div id="recommended-list" class="space-y-4">
                        ${recommended.length > 0 ? recommended.map(job => `
                            <div class="card card-hover flex flex-col md:flex-row gap-6 items-start md:items-center">
                                <div class="w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center text-blue-500 font-bold shrink-0">
                                    ${job.company[0]}
                                </div>
                                <div class="flex-1 space-y-1">
                                    <div class="flex items-center gap-2">
                                        <h4 class="font-bold">${job.title}</h4>
                                        <span class="badge badge-green text-[10px]">95% Match</span>
                                    </div>
                                    <p class="text-sm text-slate-400">${job.company} • ${job.city}</p>
                                    <div class="flex gap-2 pt-2">
                                        <span class="text-xs px-2 py-1 bg-slate-800 rounded text-slate-300">${job.sector}</span>
                                        <span class="text-xs px-2 py-1 bg-slate-800 rounded text-slate-300 font-medium">${formatCurrency(job.salary)}</span>
                                    </div>
                                </div>
                                <button class="btn btn-primary btn-apply" data-id="${job.id}">Aplicar</button>
                            </div>
                        `).join('') : `
                            <div class="card p-10 text-center text-slate-500">
                                <p>No hay recomendaciones personalizadas por ahora.</p>
                            </div>
                        `}
                    </div>
                </div>

                <!-- Application History -->
                <div>
                    <h3 class="text-xl font-bold mb-6">Tus Postulaciones</h3>
                    <div class="card overflow-hidden p-0">
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-sm">
                                <thead class="bg-slate-800/50 text-slate-300 uppercase text-[11px] font-bold tracking-wider">
                                    <tr>
                                        <th class="px-6 py-4">Cargo / Empresa</th>
                                        <th class="px-6 py-4">Fecha</th>
                                        <th class="px-6 py-4">Estado</th>
                                        <th class="px-6 py-4">Acción</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-800">
                                    ${applications.length > 0 ? applications.map(app => `
                                        <tr class="hover:bg-slate-800/30 transition-colors">
                                            <td class="px-6 py-4">
                                                <div class="font-semibold text-white">${app.job?.title || 'Vacante eliminada'}</div>
                                                <div class="text-slate-500 text-xs">${app.job?.company || '-'}</div>
                                            </td>
                                            <td class="px-6 py-4 text-slate-400">${formatDate(app.date)}</td>
                                            <td class="px-6 py-4">
                                                <span class="badge ${getStatusBadge(app.status)}">${app.status}</span>
                                            </td>
                                            <td class="px-6 py-4">
                                                <button class="text-blue-500 hover:underline">Ver detalles</button>
                                            </td>
                                        </tr>
                                    `).join('') : `
                                        <tr>
                                            <td colspan="4" class="px-6 py-10 text-center text-slate-500 italic">Aún no te has postulado a ninguna vacante.</td>
                                        </tr>
                                    `}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Profile Sidebar -->
            <div class="space-y-6">
                <div class="card">
                    <h4 class="font-bold mb-4">Tu Perfil</h4>
                    <div class="space-y-4">
                        <div class="flex items-center gap-4">
                            <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center font-bold text-xl">${user.full_name[0]}</div>
                            <div>
                                <div class="font-bold">${user.full_name}</div>
                                <div class="text-xs text-slate-500">${user.username}</div>
                            </div>
                        </div>
                        <div class="pt-4 border-t border-slate-800 space-y-3">
                            <div class="text-xs">
                                <span class="text-slate-500 block">Profesión</span>
                                <span class="font-medium">${user.profession}</span>
                            </div>
                            <div class="text-xs">
                                <span class="text-slate-500 block">Sector</span>
                                <span class="font-medium">${user.sector}</span>
                            </div>
                            <div class="text-xs">
                                <span class="text-slate-500 block">Ubicación deseada</span>
                                <span class="font-medium">${user.city}</span>
                            </div>
                        </div>
                        <button class="btn btn-secondary w-full text-xs">Editar Perfil</button>
                    </div>
                </div>

                <div class="card bg-indigo-600/10 border-indigo-500/20">
                    <h4 class="font-bold text-indigo-400 mb-2">Notificaciones</h4>
                    <div class="space-y-3">
                        <div class="text-xs p-3 bg-slate-900/50 rounded-lg border border-slate-800">
                            <p class="font-bold mb-1">Nueva vacante recomendada</p>
                            <p class="text-slate-400">Hay una vacante de Desarrollador Senior que coincide con tu perfil.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
};

const getRecommendations = (user) => {
    const vacancies = store.getVacancies();
    const keywords = (user.keywords || '').toLowerCase().split(',').map(k => k.trim());
    
    return vacancies.filter(v => {
        const matchesSector = v.sector === user.sector;
        const matchesCity = v.city.toLowerCase() === user.city.toLowerCase();
        const matchesProfession = v.title.toLowerCase().includes(user.profession.toLowerCase());
        const matchesKeywords = keywords.some(k => v.description.toLowerCase().includes(k) || v.title.toLowerCase().includes(k));
        
        return matchesSector || matchesCity || matchesProfession || matchesKeywords;
    }).slice(0, 3); // Top 3
};

const getStatusBadge = (status) => {
    switch (status) {
        case 'Enviada': return 'badge-blue';
        case 'En revisión': return 'badge-purple';
        case 'Seleccionado': return 'badge-green';
        case 'No seleccionado': return 'badge-red';
        default: return 'badge-blue';
    }
};

export const initSeekerDashboardEvents = () => {
    document.querySelectorAll('.btn-apply').forEach(btn => {
        btn.onclick = () => {
            const success = store.applyToJob(btn.dataset.id);
            if (success) {
                showToast('¡Postulación enviada!');
                window.location.reload(); // Simple refresh for update
            }
        };
    });
};
