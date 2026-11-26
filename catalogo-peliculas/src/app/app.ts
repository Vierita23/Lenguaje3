import { Component, HostListener, inject } from '@angular/core';
import { Destacados } from './destacados/destacados';
import { Reproductor } from './reproductor/reproductor';
import { Sala } from './sala/sala';
import { Pelicula } from './modelos/pelicula';
import { Catalogo } from './servicios/catalogo';

// Componente raíz standalone. Angular 22 no usa NgModule:
// la clase se declara con @Component y se arranca con bootstrapApplication.
@Component({
  selector: 'app-root',
  imports: [Destacados, Sala, Reproductor],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly catalogo = inject(Catalogo);
  protected readonly destacada: Pelicula = this.catalogo.peliculas[0];

  protected buscar(evento: Event): void {
    const campo = evento.target as HTMLInputElement;
    this.catalogo.textoBusqueda.set(campo.value);
  }

  protected marcarFavorita(id: number, evento: Event): void {
    evento.stopPropagation();
    this.catalogo.alternarFavorita(id);
  }

  @HostListener('document:keydown.escape')
  protected cerrarConEscape(): void {
    this.catalogo.cerrarDetalle();
  }
}
