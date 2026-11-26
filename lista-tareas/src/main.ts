import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Arranque zoneless. Este archivo no importa zone.js.
console.log('Detección de cambios: zoneless (sin Zone.js).');

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
