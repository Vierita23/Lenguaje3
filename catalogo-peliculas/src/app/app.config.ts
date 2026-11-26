import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    // Zoneless. Desde Angular 21 es el modo por defecto y esta función lo deja explícito.
    // No se carga zone.js: la vista se actualiza al cambiar un signal o al ejecutar un evento de la plantilla.
    provideZonelessChangeDetection(),

    // SSR + hidratación. En Angular 22 provideClientHydration() ya incluye la hidratación incremental,
    // por eso no se llama withIncrementalHydration() (obsoleta desde la v22).
    // withEventReplay() guarda los clics hechos antes de que termine la hidratación y los vuelve a disparar.
    provideClientHydration(withEventReplay()),
  ],
};
