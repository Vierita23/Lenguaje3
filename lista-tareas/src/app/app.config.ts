import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

// Configuración zoneless. Es la que usa `npm run start:zoneless`.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    // Zoneless. Angular 21+ ya no depende de Zone.js.
    // La vista se actualiza al cambiar un signal o al disparar un evento de la plantilla.
    provideZonelessChangeDetection(),

    // SSR: el navegador reutiliza el HTML que generó el servidor.
    // Desde Angular 22 la hidratación incremental viene incluida en provideClientHydration().
    // withIncrementalHydration() quedó obsoleta en la v22.
    // withEventReplay() es la API oficial para repetir clics hechos antes de hidratar.
    provideClientHydration(withEventReplay()),
  ],
};
