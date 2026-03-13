/**
 * Main Application Entry Point
 */
import { Router } from './router.js';
import { store } from './store.js';
import { HomeView } from './views/home.js';
import { LoginView, initLoginEvents } from './views/login.js';
import { RegisterView, initRegisterEvents } from './views/register.js';
import { JobsView, initJobsEvents } from './views/jobs.js';
import { SeekerDashboardView, initSeekerDashboardEvents } from './views/dashboard-seeker.js';
import { RecruiterDashboardView, initRecruiterDashboardEvents } from './views/dashboard-recruiter.js';

// Define Routes
const routes = {
    'home': HomeView,
    'login': LoginView,
    'register': RegisterView,
    'jobs': JobsView,
    'dashboard-seeker': SeekerDashboardView,
    'dashboard-recruiter': RecruiterDashboardView
};

// Initialize Router
const router = new Router(routes);

// Global UI Updates based on session
const updateUI = () => {
    const user = store.getCurrentUser();
    const navDashboard = document.getElementById('nav-dashboard');
    const authButtons = document.getElementById('auth-buttons');
    const userProfile = document.getElementById('user-profile');
    const userName = document.getElementById('user-name');

    if (user) {
        authButtons.style.display = 'none';
        userProfile.style.display = 'flex';
        userName.textContent = user.full_name;
        
        navDashboard.style.display = 'block';
        navDashboard.setAttribute('data-link', user.type === 'seeker' ? 'dashboard-seeker' : 'dashboard-recruiter');
    } else {
        authButtons.style.display = 'flex';
        userProfile.style.display = 'none';
        navDashboard.style.display = 'none';
    }
};

// Listen for view changes to re-bind events
window.addEventListener('view-changed', (e) => {
    const view = e.detail;
    
    // Auto-update UI on every navigation
    updateUI();

    // Initialize View-Specific Logic
    if (view === 'login') initLoginEvents();
    if (view === 'register') initRegisterEvents();
    if (view === 'jobs') initJobsEvents();
    if (view === 'dashboard-seeker') initSeekerDashboardEvents();
    if (view === 'dashboard-recruiter') initRecruiterDashboardEvents();
});

// Logout Logic
document.getElementById('logout-btn').onclick = () => {
    store.logout();
    updateUI();
    router.navigateTo('home');
};

// Initial state check
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
    router.handleRoute(); // Load initial route from hash
});
