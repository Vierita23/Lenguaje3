import { RenderMode, ServerRoute } from '@angular/ssr';

// RenderMode.Server genera el HTML en el servidor en cada visita.
// Así el catálogo llega ya pintado, antes de que el navegador ejecute Angular.
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
