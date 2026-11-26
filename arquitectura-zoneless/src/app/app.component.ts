import { Component } from '@angular/core';
import { ContadorComponent } from './contador/contador.component';
import { InfoAngularComponent } from './info-angular/info-angular.component';

@Component({
  selector: 'app-root',
  imports: [ContadorComponent, InfoAngularComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {}
