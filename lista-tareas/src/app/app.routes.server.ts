import { RenderMode, ServerRoute } from '@angular/ssr';

// SSR: el servidor genera el HTML de la lista en cada visita.
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
