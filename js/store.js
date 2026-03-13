/**
 * Central State Management for NextJob
 * Handles data persistence using LocalStorage
 */

const STORAGE_KEY = 'nextjob_data';

const initialState = {
    users: [], 
    vacancies: [
        {
            id: '1',
            code: 'VAC-MODERN-01',
            title: 'Senior Frontend Developer (Vanilla JS)',
            company: 'TechFlow Solutions',
            city: 'Bogotá',
            sector: 'Tecnología',
            description: 'Buscamos un experto en JavaScript puro para revitalizar nuestras interfaces legadas. Experiencia en optimización de rendimiento y diseño atómico es un plus.',
            salary: 8500000,
            deadline: '2026-12-31',
            startDate: '2026-04-01',
            status: 'active',
            recruiterId: 'seed-recruiter'
        },
        {
            id: '2',
            code: 'VAC-MODERN-02',
            title: 'Especialista en Marketing Digital',
            company: 'Global Growth',
            city: 'Medellín',
            sector: 'Marketing',
            description: 'Únete a nuestro equipo para liderar campañas de escala global. Se requiere conocimiento profundo en SEO, SEM y analítica de datos.',
            salary: 4500000,
            deadline: '2026-12-31',
            startDate: '2026-03-20',
            status: 'active',
            recruiterId: 'seed-recruiter'
        }
    ],
    applications: [],
    session: null
};

class Store {
    constructor() {
        this.state = this._load();
        this.subscribers = [];
    }

    _load() {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : initialState;
    }

    _save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        this.subscribers.forEach(callback => callback(this.state));
    }

    subscribe(callback) {
        this.subscribers.push(callback);
    }

    // AUTH ACTIONS
    registerUser(userData) {
        const id = Date.now().toString();
        const newUser = { ...userData, id };
        this.state.users.push(newUser);
        this._save();
        return newUser;
    }

    login(username, password) {
        const user = this.state.users.find(u => u.username === username && u.password === password);
        if (user) {
            this.state.session = { userId: user.id, userType: user.type };
            this._save();
            return user;
        }
        return null;
    }

    logout() {
        this.state.session = null;
        this._save();
    }

    getCurrentUser() {
        if (!this.state.session) return null;
        return this.state.users.find(u => u.id === this.state.session.userId);
    }

    // VACANCY ACTIONS
    addVacancy(vacancyData) {
        const code = `VAC-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        const newVacancy = { 
            ...vacancyData, 
            id: Date.now().toString(), 
            code,
            recruiterId: this.state.session.userId,
            status: 'active',
            createdAt: new Date().toISOString()
        };
        this.state.vacancies.push(newVacancy);
        this._save();
        return newVacancy;
    }

    getVacancies() {
        // Filter out expired vacancies automatically
        const now = new Date();
        return this.state.vacancies.filter(v => {
            const deadline = new Date(v.deadline);
            return deadline >= now && v.status === 'active';
        });
    }

    getRecruiterVacancies(recruiterId) {
        return this.state.vacancies.filter(v => v.recruiterId === recruiterId);
    }

    // APPLICATION ACTIONS
    applyToJob(vacancyId) {
        if (!this.state.session || this.state.session.userType !== 'seeker') return false;
        
        const existing = this.state.applications.find(
            a => a.seekerId === this.state.session.userId && a.vacancyId === vacancyId
        );
        if (existing) return false;

        const newApp = {
            id: Date.now().toString(),
            seekerId: this.state.session.userId,
            vacancyId,
            status: 'Enviada',
            date: new Date().toISOString()
        };
        this.state.applications.push(newApp);
        this._save();
        return true;
    }

    getSeekerApplications(seekerId) {
        return this.state.applications.filter(a => a.seekerId === seekerId).map(app => ({
            ...app,
            job: this.state.vacancies.find(v => v.id === app.vacancyId)
        }));
    }

    getVacancyApplications(vacancyId) {
        return this.state.applications.filter(a => a.vacancyId === vacancyId).map(app => ({
            ...app,
            seeker: this.state.users.find(u => u.id === app.seekerId)
        }));
    }

    updateApplicationStatus(appId, newStatus) {
        const app = this.state.applications.find(a => a.id === appId);
        if (app) {
            app.status = newStatus;
            this._save();
            return true;
        }
        return false;
    }
}

export const store = new Store();
