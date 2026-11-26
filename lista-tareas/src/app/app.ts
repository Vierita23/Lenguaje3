import { Component, inject } from '@angular/core';
import { TareasCompletadas } from './tareas-completadas/tareas-completadas';
import { TareasService } from './tareas.service';

// Componente raíz standalone. No hay NgModule.
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TareasCompletadas],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly tareas = inject(TareasService);

  agregar(evento: Event): void {
    evento.preventDefault();
    const formulario = evento.target as HTMLFormElement;
    const campo = formulario.elements.namedItem('titulo') as HTMLInputElement;
    this.tareas.agregar(campo.value);
    formulario.reset();
  }
}
