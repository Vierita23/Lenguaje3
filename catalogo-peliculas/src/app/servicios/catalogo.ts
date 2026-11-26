import { Injectable, computed, effect, signal } from '@angular/core';
import { PELICULAS } from '../datos/peliculas';
import { Pelicula } from '../modelos/pelicula';

@Injectable({ providedIn: 'root' })
export class Catalogo {
  readonly peliculas: readonly Pelicula[] = PELICULAS;

  readonly generos: readonly string[] = [
    'Todos',
    ...new Set(PELICULAS.map((pelicula) => pelicula.genero)),
  ];

  // signal(): lo que el usuario escribe en la barra de búsqueda.
  readonly textoBusqueda = signal('');

  // signal(): género elegido. "Todos" deja pasar el catálogo completo.
  readonly generoActivo = signal('Todos');

  // signal(): ids de las películas marcadas como favoritas.
  readonly idsFavoritos = signal<number[]>([]);

  // signal(): película abierta en el detalle. null cierra el panel.
  readonly peliculaActiva = signal<Pelicula | null>(null);

  // computed(): películas que coinciden con el nombre y el género activos.
  readonly peliculasFiltradas = computed(() => {
    const texto = normalizar(this.textoBusqueda().trim());
    const genero = this.generoActivo();

    return this.peliculas.filter((pelicula) => {
      const coincideNombre = normalizar(pelicula.titulo).includes(texto);
      const coincideGenero = genero === 'Todos' || pelicula.genero === genero;
      return coincideNombre && coincideGenero;
    });
  });

  // computed(): número que se muestra en la barra, junto al corazón.
  readonly cantidadFavoritos = computed(() => this.idsFavoritos().length);

  constructor() {
    // effect(): cada cambio de favoritos queda escrito en la consola del navegador.
    // La primera línea es el estado inicial (cero). Las siguientes salen al marcar o desmarcar.
    effect(() => {
      const ids = this.idsFavoritos();
      console.log('Favoritos actualizados:', ids.length, ids);
    });
  }

  alternarFavorita(id: number): void {
    this.idsFavoritos.update((ids) =>
      ids.includes(id) ? ids.filter((actual) => actual !== id) : [...ids, id],
    );
  }

  abrirDetalle(pelicula: Pelicula): void {
    this.peliculaActiva.set(pelicula);
  }

  cerrarDetalle(): void {
    this.peliculaActiva.set(null);
  }
}

function normalizar(valor: string): string {
  return valor
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
