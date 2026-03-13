/**
 * Simple SPA Router for NextJob
 */

export class Router {
    constructor(routes) {
        this.routes = routes;
        this.appRoot = document.getElementById('app-root');
        
        window.addEventListener('popstate', () => this.handleRoute());
        document.body.addEventListener('click', e => {
            const link = e.target.closest('[data-link]');
            if (link) {
                e.preventDefault();
                this.navigateTo(link.getAttribute('data-link'));
            }
        });
    }

    async navigateTo(path) {
        window.history.pushState(null, null, `#${path}`);
        await this.handleRoute();
    }

    async handleRoute() {
        const hash = window.location.hash.replace('#', '') || 'home';
        const route = this.routes[hash] || this.routes['home'];
        
        // Show loader
        this.appRoot.innerHTML = `
            <div class="flex items-center justify-center min-h-[60vh]">
                <div class="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        `;

        try {
            const html = await route();
            this.appRoot.innerHTML = `<div class="fade-in">${html}</div>`;
            
            // Re-bind events if needed (views should handle their own events via a lifecycle)
            window.dispatchEvent(new CustomEvent('view-changed', { detail: hash }));
        } catch (error) {
            console.error('Routing error:', error);
            this.appRoot.innerHTML = `<div class="p-10 text-center text-red-400">Error al cargar la página.</div>`;
        }

        // Scroll to top
        window.scrollTo(0, 0);
    }
}
