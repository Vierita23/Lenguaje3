import { Component, ElementRef, EventEmitter, HostListener, Output, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-buscador-tarea',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './buscador-tarea.component.html',
  styleUrls: ['./buscador-tarea.component.css'],
})
export class BuscadorTareaComponent {
  @Output() nuevaTareaEvent = new EventEmitter<{ titulo: string; prioridad: 'Baja' | 'Media' | 'Alta' }>();
  @Output() filtrarEvent = new EventEmitter<string>();

  prioridadSeleccionada: 'Baja' | 'Media' | 'Alta' = 'Media';
  private cajaFiltro = viewChild<ElementRef<HTMLInputElement>>('inputFiltro');

  onSeleccionarPrioridad(e: Event): void {
    const select = e.target as HTMLSelectElement;
    this.prioridadSeleccionada = select.value as 'Baja' | 'Media' | 'Alta';
  }

  emitirNuevaTarea(inputElement: HTMLInputElement): void {
    const texto = inputElement.value.trim();
    if (texto) {
      this.nuevaTareaEvent.emit({
        titulo: texto,
        prioridad: this.prioridadSeleccionada,
      });
      inputElement.value = '';
    }
  }

  onInputFiltrar(e: Event): void {
    const texto = (e.target as HTMLInputElement).value;
    this.filtrarEvent.emit(texto);
  }

  @HostListener('window:keydown.escape')
  limpiarBusqueda(): void {
    const caja = this.cajaFiltro()?.nativeElement;
    if (!caja) {
      return;
    }
    caja.value = '';
    this.filtrarEvent.emit('');
  }
}
