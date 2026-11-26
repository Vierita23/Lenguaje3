// Zone.js entra por "polyfills" en angular.json, antes de este archivo.
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Arranque con Zone.js. La configuración "zone" de angular.json usa este archivo como entrada.
console.log('Detección de cambios: Zone.js.');

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
