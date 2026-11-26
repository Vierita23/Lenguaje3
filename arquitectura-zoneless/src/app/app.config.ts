import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';

// Configuración del navegador. El servidor la reutiliza en app.config.server.ts.
export const appConfig: ApplicationConfig = {
  providers: [
    // Desde Angular 21 la aplicación ya nace sin Zone.js.
    // Esta función lo deja escrito para poder explicarlo: Angular actualiza
    // la vista cuando cambia un signal o cuando se ejecuta un evento de la plantilla.
    provideZonelessChangeDetection(),
    provideBrowserGlobalErrorListeners(),
    // Activa la hidratación del HTML que generó el servidor.
    // En Angular 22 la hidratación incremental viene incluida aquí.
    // withIncrementalHydration() existe, pero está obsoleta desde la v22.
    provideClientHydration(),
  ],
};
