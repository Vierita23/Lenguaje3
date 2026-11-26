import { Component, inject } from '@angular/core';
import { TareasService } from '../tareas.service';

// Componente standalone. En Angular 19+ lo es por defecto; se deja escrito para la exposición.
// Este componente es el bloque que se hidrata con @defer (hydrate on interaction).
@Component({
  selector: 'app-tareas-completadas',
  standalone: true,
  templateUrl: './tareas-completadas.html',
  styleUrl: './tareas-completadas.css',
})
export class TareasCompletadas {
  protected readonly tareas = inject(TareasService);
}
