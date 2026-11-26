import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// No se importa zone.js. La detección de cambios zoneless no lo necesita.
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
