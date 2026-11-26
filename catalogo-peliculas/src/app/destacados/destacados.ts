import { afterNextRender, Component, inject } from '@angular/core';
import { Catalogo } from '../servicios/catalogo';

@Component({
  selector: 'app-destacados',
  templateUrl: './destacados.html',
})
export class Destacados {
  protected readonly catalogo = inject(Catalogo);

  // Tres títulos fijos. No dependen del filtro, así el HTML del servidor no queda desactualizado.
  protected readonly peliculas = this.catalogo.peliculas.filter((pelicula) =>
    [1, 3, 6].includes(pelicula.id),
  );

  constructor() {
    // afterNextRender no corre en el servidor.
    // Este componente está dentro de @defer (hydrate on idle):
    // en el navegador el mensaje aparece cuando el navegador queda libre, no al hacer clic.
    afterNextRender(() => {
      console.log('Hidratación incremental: destacados (idle)');
    });
  }
}
