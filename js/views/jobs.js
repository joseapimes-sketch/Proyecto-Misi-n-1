/**
 * Jobs Listing View with Advanced Search
 */
import { store } from '../store.js';
import { formatCurrency, showToast } from '../utils.js';

export const JobsView = () => {
    const user = store.getCurrentUser();
    
    return `
    <div class="container mx-auto px-6 py-12">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h2 class="text-3xl font-bold">Explorar Vacantes</h2>
                <p class="text-slate-400">Encuentra tu próximo reto profesional entre ${store.getVacancies().length} oportunidades activas.</p>
            </div>
            
            <div class="flex gap-3 w-full md:w-auto">
                <div class="relative flex-1 md:w-80">
                    <input type="text" id="search-input" class="input-field pl-10" placeholder="Buscar por cargo, empresa...">
                    <svg class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </div>
                <button id="filter-btn" class="btn btn-secondary p-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg>
                </button>
            </div>
        </div>

        <div id="filters-panel" class="hidden grid grid-cols-1 md:grid-cols-4 gap-4 p-6 bg-slate-900 rounded-xl border border-slate-800 mb-10">
            <div class="input-group mb-0">
                <label class="input-label">Ciudad</label>
                <input type="text" id="filter-city" class="input-field" placeholder="Ej. Bogotá">
            </div>
            <div class="input-group mb-0">
                <label class="input-label">Sector</label>
                <select id="filter-sector" class="input-field">
                    <option value="">Todos los sectores</option>
                    <option value="Tecnología">Tecnología</option>
                    <option value="Salud">Salud</option>
                    <option value="Finanzas">Finanzas</option>
                </select>
            </div>
            <div class="input-group mb-0">
                <label class="input-label">Salario Mínimo</label>
                <input type="number" id="filter-salary" class="input-field" placeholder="0">
            </div>
            <div class="flex items-end">
                <button id="apply-filters" class="btn btn-primary w-full">Aplicar Filtros</button>
            </div>
        </div>

        <div id="jobs-container" class="grid-cards">
            <!-- Jobs will be injected here -->
        </div>

        <div id="no-results" class="hidden py-20 text-center">
            <div class="text-5xl mb-4">🔍</div>
            <h3 class="text-xl font-bold mb-2">No encontramos vacantes</h3>
            <p class="text-slate-400">Intenta ajustar tus términos de búsqueda o filtros.</p>
        </div>
    </div>
    `;
};

export const initJobsEvents = () => {
    const jobsContainer = document.getElementById('jobs-container');
    const searchInput = document.getElementById('search-input');
    const filterBtn = document.getElementById('filter-btn');
    const filtersPanel = document.getElementById('filters-panel');
    const applyFiltersBtn = document.getElementById('apply-filters');
    const noResults = document.getElementById('no-results');

    const renderJobs = (filteredJobs) => {
        if (filteredJobs.length === 0) {
            jobsContainer.innerHTML = '';
            noResults.classList.remove('hidden');
            return;
        }
        noResults.classList.add('hidden');

        jobsContainer.innerHTML = filteredJobs.map(job => `
            <div class="card card-hover flex flex-col justify-between">
                <div class="space-y-4">
                    <div class="flex justify-between items-start">
                        <div class="badge badge-blue">${job.sector}</div>
                        <span class="text-xs text-slate-500">${job.code}</span>
                    </div>
                    <div>
                        <h3 class="text-lg font-bold mb-1">${job.title}</h3>
                        <p class="text-sm text-blue-400 font-semibold">${job.company}</p>
                    </div>
                    <div class="flex items-center gap-4 text-sm text-slate-400">
                        <span class="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                            ${job.city}
                        </span>
                        <span class="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4h10"/></svg>
                            ${formatCurrency(job.salary)}
                        </span>
                    </div>
                    <p class="text-sm text-slate-400 line-clamp-2">${job.description}</p>
                </div>
                
                <div class="mt-8 pt-4 border-t border-slate-800">
                    <button class="btn btn-primary w-full apply-btn" data-id="${job.id}">
                        Aplicar ahora
                    </button>
                </div>
            </div>
        `).join('');

        // Re-bind apply buttons
        document.querySelectorAll('.apply-btn').forEach(btn => {
            btn.onclick = () => handleApply(btn.dataset.id);
        });
    };

    const handleApply = (jobId) => {
        const user = store.getCurrentUser();
        if (!user) {
            showToast('Debes iniciar sesión para aplicar.', 'error');
            window.location.hash = '#login';
            return;
        }
        if (user.type !== 'seeker') {
            showToast('Solo los aspirantes pueden aplicar a vacantes.', 'error');
            return;
        }

        const success = store.applyToJob(jobId);
        if (success) {
            showToast('¡Postulación enviada con éxito!');
        } else {
            showToast('Ya te has postulado a esta vacante.', 'warning');
        }
    };

    const filterJobs = () => {
        const query = searchInput.value.toLowerCase();
        const city = document.getElementById('filter-city').value.toLowerCase();
        const sector = document.getElementById('filter-sector').value;
        const minSalary = parseFloat(document.getElementById('filter-salary').value) || 0;

        const filtered = store.getVacancies().filter(job => {
            const matchesQuery = job.title.toLowerCase().includes(query) || 
                               job.company.toLowerCase().includes(query) ||
                               job.description.toLowerCase().includes(query);
            const matchesCity = !city || job.city.toLowerCase().includes(city);
            const matchesSector = !sector || job.sector === sector;
            const matchesSalary = job.salary >= minSalary;

            return matchesQuery && matchesCity && matchesSector && matchesSalary;
        });

        renderJobs(filtered);
    };

    filterBtn.onclick = () => filtersPanel.classList.toggle('hidden');
    applyFiltersBtn.onclick = filterJobs;
    searchInput.oninput = filterJobs;

    // Initial render
    renderJobs(store.getVacancies());
};
