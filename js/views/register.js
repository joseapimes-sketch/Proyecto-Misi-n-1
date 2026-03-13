/**
 * Register View
 */
import { store } from '../store.js';
import { showToast } from '../utils.js';

export const RegisterView = () => {
    // We use a function that returns HTML, but we'll manage the toggle logic via events
    return `
        <div class="container mx-auto px-6 py-12">
            <div class="form-container">
                <div class="text-center mb-10">
                    <h2 class="text-3xl font-bold mb-2">Crear una cuenta</h2>
                    <p class="text-slate-400">Únete a la red de empleo más moderna</p>
                </div>

                <div class="flex p-1 bg-slate-900 rounded-xl mb-8 border border-slate-800">
                    <button id="tab-seeker" class="flex-1 py-3 text-sm font-semibold rounded-lg bg-blue-600 text-white transition-all">Aspirante</button>
                    <button id="tab-recruiter" class="flex-1 py-3 text-sm font-semibold rounded-lg text-slate-400 hover:text-white transition-all">Reclutador</button>
                </div>

                <form id="register-form" class="space-y-4">
                    <input type="hidden" id="user-type" name="type" value="seeker">
                    
                    <div class="input-group">
                        <label class="input-label">Nombre completo</label>
                        <input type="text" name="full_name" class="input-field" required placeholder="Ej. Juan Pérez">
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="input-group">
                            <label class="input-label">Correo electrónico</label>
                            <input type="email" name="email" class="input-field" required placeholder="email@ejemplo.com">
                        </div>
                        <div class="input-group">
                            <label class="input-label">Teléfono</label>
                            <input type="tel" name="phone" class="input-field" required placeholder="+57 321...">
                        </div>
                    </div>

                    <div class="input-group">
                        <label class="input-label">Nombre de usuario</label>
                        <input type="text" name="username" class="input-field" required placeholder="juanperez123">
                    </div>

                    <!-- Dynamic Fields for Seeker -->
                    <div id="seeker-fields" class="space-y-4">
                        <div class="input-group">
                            <label class="input-label">Profesión</label>
                            <input type="text" name="profession" class="input-field" placeholder="Ej. Desarrollador Web">
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="input-group">
                                <label class="input-label">Sector de interés</label>
                                <select name="sector" class="input-field">
                                    <option value="Tecnología">Tecnología</option>
                                    <option value="Salud">Salud</option>
                                    <option value="Educación">Educación</option>
                                    <option value="Finanzas">Finanzas</option>
                                    <option value="Otro">Otro</option>
                                </select>
                            </div>
                            <div class="input-group">
                                <label class="input-label">Ciudad de interés</label>
                                <input type="text" name="city" class="input-field" placeholder="Ej. Bogotá">
                            </div>
                        </div>
                        <div class="input-group">
                            <label class="input-label">Palabras clave (sep. por comas)</label>
                            <input type="text" name="keywords" class="input-field" placeholder="JavaScript, React, UI/UX">
                        </div>
                        <div class="input-group">
                            <label class="input-label">Hoja de Vida (PDF)</label>
                            <div class="relative">
                                <input type="file" id="cv-upload" accept=".pdf" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                                <div class="input-field flex items-center justify-between pointer-events-none">
                                    <span id="cv-filename" class="text-slate-500 italic">Seleccionar archivo...</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Dynamic Fields for Recruiter -->
                    <div id="recruiter-fields" class="space-y-4 hidden">
                        <div class="input-group">
                            <label class="input-label">Nombre de la Empresa</label>
                            <input type="text" name="company" class="input-field" placeholder="Nombre de tu empresa">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="input-group">
                            <label class="input-label">Contraseña</label>
                            <div class="relative">
                                <input type="password" id="password" name="password" class="input-field pr-10" required>
                                <button type="button" class="toggle-password absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                                </button>
                            </div>
                        </div>
                        <div class="input-group">
                            <label class="input-label">Confirmar Contraseña</label>
                            <input type="password" id="confirm_password" name="confirm_password" class="input-field" required>
                        </div>
                    </div>

                    <div id="password-requirements" class="text-[10px] text-slate-500 space-y-1 mb-4">
                        <p id="req-length">• Mínimo 8 caracteres</p>
                        <p id="req-upper">• Al menos una mayúscula</p>
                        <p id="req-number">• Al menos un número</p>
                        <p id="req-special">• Al menos un carácter especial</p>
                    </div>

                    <button type="submit" class="w-full btn btn-primary py-4 mt-6">Registrarse</button>
                </form>

                <p class="text-center mt-8 text-sm text-slate-400">
                    ¿Ya tienes una cuenta? <a href="#" class="text-blue-500 font-semibold" data-link="login">Inicia sesión</a>
                </p>
            </div>
        </div>
    `;
};

// Logic for Register View
export const initRegisterEvents = () => {
    const form = document.getElementById('register-form');
    if (!form) return;

    const seekerTab = document.getElementById('tab-seeker');
    const recruiterTab = document.getElementById('tab-recruiter');
    const userTypeInput = document.getElementById('user-type');
    const seekerFields = document.getElementById('seeker-fields');
    const recruiterFields = document.getElementById('recruiter-fields');
    const cvInput = document.getElementById('cv-upload');
    const cvFilename = document.getElementById('cv-filename');
    const passToggles = document.querySelectorAll('.toggle-password');

    // Tab Switching
    const setType = (type) => {
        userTypeInput.value = type;
        if (type === 'seeker') {
            seekerTab.className = 'flex-1 py-3 text-sm font-semibold rounded-lg bg-blue-600 text-white transition-all';
            recruiterTab.className = 'flex-1 py-3 text-sm font-semibold rounded-lg text-slate-400 hover:text-white transition-all';
            seekerFields.classList.remove('hidden');
            recruiterFields.classList.add('hidden');
        } else {
            recruiterTab.className = 'flex-1 py-3 text-sm font-semibold rounded-lg bg-blue-600 text-white transition-all';
            seekerTab.className = 'flex-1 py-3 text-sm font-semibold rounded-lg text-slate-400 hover:text-white transition-all';
            recruiterFields.classList.remove('hidden');
            seekerFields.classList.add('hidden');
        }
    };

    seekerTab.onclick = () => setType('seeker');
    recruiterTab.onclick = () => setType('recruiter');

    // CV Upload visualization
    cvInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            cvFilename.textContent = file.name;
            cvFilename.classList.remove('text-slate-500');
            cvFilename.classList.add('text-blue-400');
        }
    };

    // Toggle Password
    passToggles.forEach(btn => {
        btn.onclick = () => {
            const input = btn.previousElementSibling;
            input.type = input.type === 'password' ? 'text' : 'password';
        };
    });

    // Validations & Submission
    form.onsubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Password requirements
        const pass = data.password;
        const confirm = data.confirm_password;
        
        const hasUpper = /[A-Z]/.test(pass);
        const hasNumber = /[0-9]/.test(pass);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pass);

        if (pass.length < 8 || !hasUpper || !hasNumber || !hasSpecial) {
            showToast('La contraseña no cumple con los requisitos mínimos.', 'error');
            return;
        }

        if (pass !== confirm) {
            showToast('Las contraseñas no coinciden.', 'error');
            return;
        }

        if (data.type === 'seeker') {
            const cvFile = cvInput.files[0];
            if (!cvFile) {
                showToast('Por favor carga tu hoja de vida en PDF.', 'error');
                return;
            }
            // In a real app we'd upload. Here we'll store the name.
            data.cv_name = cvFile.name;
        }

        // Store user
        const newUser = store.registerUser(data);
        showToast('Registro exitoso. ¡Bienvenido a NextJob!');
        
        // Auto Login
        store.login(data.username, data.password);
        window.location.hash = '#home';
    };
};
