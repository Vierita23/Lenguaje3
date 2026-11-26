import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

// Configuración con Zone.js. Es la que usa `npm run start:zone`.
// La plantilla y los signals son los mismos. Cambia quién programa la detección de cambios.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    // Zone.js parchea el navegador (clics, promesas, temporizadores) y avisa a Angular.
    // provideZoneChangeDetection sustituye el modo zoneless, que es el predeterminado desde Angular 21.
    provideZoneChangeDetection({ eventCoalescing: true }),

    // La hidratación no cambia entre las dos configuraciones.
    provideClientHydration(withEventReplay()),
  ],
};
