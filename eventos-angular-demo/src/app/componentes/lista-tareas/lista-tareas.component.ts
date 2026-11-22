import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tarea } from '../../models/tarea.model';
import { BuscadorTareaComponent } from '../buscador-tarea/buscador-tarea.component';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [CommonModule, BuscadorTareaComponent],
  templateUrl: './lista-tareas.component.html',
  styleUrls: ['./lista-tareas.component.css'],
})
export class ListaTareasComponent {
  tareas = signal<Tarea[]>([
    { id: 1, titulo: 'Aprender Event Binding en Angular', prioridad: 'Alta', completada: false },
    { id: 2, titulo: 'Practicar @Output() e EventEmitter', prioridad: 'Media', completada: true },
  ]);

  filtroTexto = signal<string>('');
  ultimoMensajeGlobal = signal<string>('Ninguno');

  onAgregarTarea(nueva: { titulo: string; prioridad: 'Baja' | 'Media' | 'Alta' }): void {
    const nuevaTarea: Tarea = {
      id: Date.now(),
      titulo: nueva.titulo,
      prioridad: nueva.prioridad,
      completada: false,
    };
    this.tareas.update((lista) => [...lista, nuevaTarea]);
  }

  onFiltrar(texto: string): void {
    this.filtroTexto.set(texto);
  }

  toggleCompletada(id: number): void {
    this.tareas.update((lista) =>
      lista.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t)),
    );
  }

  eliminarTarea(id: number, event: Event): void {
    event.stopPropagation();
    this.tareas.update((lista) => lista.filter((t) => t.id !== id));
  }

  get tareasFiltradas(): Tarea[] {
    const f = this.filtroTexto().toLowerCase();
    return this.tareas().filter((t) => t.titulo.toLowerCase().includes(f));
  }

  @HostListener('window:keydown.escape', ['$event'])
  onEscapeGlobal(_e: Event): void {
    this.filtroTexto.set('');
    this.ultimoMensajeGlobal.set('Se presionó ESC (Filtro limpiado)');
  }
}
