/**
 * Login View
 */
import { store } from '../store.js';
import { showToast } from '../utils.js';

export const LoginView = () => `
    <div class="container mx-auto px-6 py-20">
        <div class="form-container">
            <div class="text-center mb-10">
                <h2 class="text-3xl font-bold mb-2">Bienvenido de nuevo</h2>
                <p class="text-slate-400">Ingresa tus credenciales para continuar</p>
            </div>

            <form id="login-form" class="space-y-6">
                <div class="input-group">
                    <label class="input-label">Nombre de usuario</label>
                    <input type="text" name="username" class="input-field" required placeholder="tu_usuario">
                </div>

                <div class="input-group">
                    <div class="flex justify-between items-center mb-2">
                        <label class="input-label mb-0">Contraseña</label>
                        <a href="#" class="text-xs text-blue-500 hover:text-blue-400">¿Olvidaste tu contraseña?</a>
                    </div>
                    <div class="relative">
                        <input type="password" name="password" class="input-field pr-10" required>
                        <button type="button" class="toggle-password absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        </button>
                    </div>
                </div>

                <button type="submit" class="w-full btn btn-primary py-4">Iniciar Sesión</button>
            </form>

            <p class="text-center mt-8 text-sm text-slate-400">
                ¿No tienes una cuenta? <a href="#" class="text-blue-500 font-semibold" data-link="register">Regístrate gratis</a>
            </p>
        </div>
    </div>
`;

export const initLoginEvents = () => {
    const form = document.getElementById('login-form');
    if (!form) return;

    const passToggle = form.querySelector('.toggle-password');
    passToggle.onclick = () => {
        const input = passToggle.previousElementSibling;
        input.type = input.type === 'password' ? 'text' : 'password';
    };

    form.onsubmit = (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        
        const user = store.login(data.username, data.password);
        
        if (user) {
            showToast(`¡Hola de nuevo, ${user.full_name.split(' ')[0]}!`);
            window.location.hash = user.type === 'seeker' ? '#dashboard-seeker' : '#dashboard-recruiter';
        } else {
            showToast('Usuario o contraseña incorrectos.', 'error');
        }
    };
};
