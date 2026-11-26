import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// No se importa zone.js. La arquitectura zoneless no lo necesita.
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
