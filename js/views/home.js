/**
 * Home View (Landing Page)
 */

export const HomeView = () => `
    <section class="container mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
        <div class="flex-1 space-y-8">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
                <span class="relative flex h-2 w-2">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Nueva York, Londres, Madrid y más
            </div>
            <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                Encuentra el <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">empleo ideal</span> para tu talento
            </h1>
            <p class="text-slate-400 text-lg max-w-xl">
                Nuestra plataforma conecta a los mejores profesionales con las empresas más innovadoras. 
                Sube tu CV hoy y deja que el trabajo te encuentre.
            </p>
            <div class="flex flex-wrap gap-4">
                <button class="btn btn-primary px-8 py-4 text-base" data-link="jobs">Explorar Vacantes</button>
                <button class="btn btn-secondary px-8 py-4 text-base" data-link="register">Publicar una Vacante</button>
            </div>
            <div class="flex items-center gap-6 pt-8 border-t border-slate-800">
                <div>
                    <div class="text-2xl font-bold">10k+</div>
                    <div class="text-slate-500 text-xs uppercase tracking-widest font-semibold">Candidatos</div>
                </div>
                <div class="w-px h-10 bg-slate-800"></div>
                <div>
                    <div class="text-2xl font-bold">500+</div>
                    <div class="text-slate-500 text-xs uppercase tracking-widest font-semibold">Empresas</div>
                </div>
                <div class="w-px h-10 bg-slate-800"></div>
                <div>
                    <div class="text-2xl font-bold">2.5k+</div>
                    <div class="text-slate-500 text-xs uppercase tracking-widest font-semibold">Vacantes</div>
                </div>
            </div>
        </div>
        <div class="flex-1 relative">
            <div class="absolute -top-20 -right-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px]"></div>
            <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px]"></div>
            
            <div class="relative card border-slate-700 bg-slate-900/50 backdrop-blur-xl p-8 space-y-6">
                <!-- Mockup of a job card -->
                <div class="flex gap-4 items-start">
                    <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 font-bold">G</div>
                    <div>
                        <h4 class="font-bold">Senior UI Designer</h4>
                        <p class="text-sm text-slate-400">Google • Madrid, España</p>
                    </div>
                </div>
                <div class="flex gap-2">
                    <span class="badge badge-blue">Remoto</span>
                    <span class="badge badge-purple">$5.000 - $8.000 USD</span>
                </div>
                <div class="space-y-2">
                    <div class="h-2 w-full bg-slate-800 rounded"></div>
                    <div class="h-2 w-3/4 bg-slate-800 rounded"></div>
                </div>
                <button class="w-full btn btn-primary py-3">Aplicar ahora</button>
            </div>
        </div>
    </section>

    <section class="bg-slate-900 border-y border-slate-800 py-24">
        <div class="container mx-auto px-6">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-5xl font-bold mb-4">¿Por qué elegir NextJob?</h2>
                <p class="text-slate-400">Diseñado para agilizar la búsqueda de talento y empleo.</p>
            </div>
            
            <div class="grid md:grid-cols-3 gap-8">
                <div class="card p-8 space-y-4">
                    <div class="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    </div>
                    <h3 class="text-xl font-bold">Seguridad Total</h3>
                    <p class="text-slate-400 text-sm">Validamos cada empresa y cada vacante para garantizar tu seguridad profesional.</p>
                </div>
                <div class="card p-8 space-y-4">
                    <div class="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center text-green-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    </div>
                    <h3 class="text-xl font-bold">Recomendaciones AI</h3>
                    <p class="text-slate-400 text-sm">Nuestro algoritmo te sugiere vacantes basadas en tus habilidades y preferencias.</p>
                </div>
                <div class="card p-8 space-y-4">
                    <div class="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    </div>
                    <h3 class="text-xl font-bold">Gestión en tiempo real</h3>
                    <p class="text-slate-400 text-sm">Sigue el estado de tus postulaciones desde tu panel personal en vivo.</p>
                </div>
            </div>
        </div>
    </section>
`;
