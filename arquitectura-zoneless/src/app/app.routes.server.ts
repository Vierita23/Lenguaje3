import { RenderMode, ServerRoute } from '@angular/ssr';

// RenderMode.Server pide el HTML al servidor en cada visita.
// Así se puede ver, con curl o en el código fuente, el contenido ya pintado.
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
