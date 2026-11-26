import { computed, effect, Injectable, signal } from '@angular/core';
import { Tarea } from './tarea.model';

@Injectable({ providedIn: 'root' })
export class TareasService {
  // signal(): estado de la lista. Al cambiarlo, la plantilla que lo lee se actualiza.
  readonly tareas = signal<Tarea[]>([
    { id: 1, titulo: 'Repasar componentes', completada: false },
    { id: 2, titulo: 'Probar la lista de tareas', completada: false },
    { id: 3, titulo: 'Leer la guía de Angular', completada: true },
  ]);

  private siguienteId = 4;

  // computed(): se recalculan solos cuando cambia el signal tareas.
  readonly pendientes = computed(() => this.tareas().filter((tarea) => !tarea.completada));
  readonly completadas = computed(() => this.tareas().filter((tarea) => tarea.completada));
  readonly cantidadPendientes = computed(() => this.pendientes().length);

  constructor() {
    // effect(): corre cada vez que cambian las tareas o el conteo. Solo escribe en la consola.
    effect(() => {
      const resumen = this.tareas().map(
        (tarea) => `${tarea.titulo} (${tarea.completada ? 'completada' : 'pendiente'})`,
      );
      console.log(`[effect] Pendientes: ${this.cantidadPendientes()}.`, resumen);
    });
  }

  agregar(titulo: string): void {
    const limpio = titulo.trim();
    if (!limpio) {
      return;
    }

    this.tareas.update((lista) => [
      ...lista,
      { id: this.siguienteId++, titulo: limpio, completada: false },
    ]);
  }

  alternar(id: number): void {
    this.tareas.update((lista) =>
      lista.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea,
      ),
    );
  }

  eliminar(id: number): void {
    this.tareas.update((lista) => lista.filter((tarea) => tarea.id !== id));
  }
}
