import { afterNextRender, Component, inject } from '@angular/core';
import { Catalogo } from '../servicios/catalogo';

@Component({
  selector: 'app-sala',
  templateUrl: './sala.html',
})
export class Sala {
  protected readonly catalogo = inject(Catalogo);

  constructor() {
    // Este componente está dentro de @defer (hydrate on viewport).
    // El mensaje de consola sale cuando la sección entra en la pantalla, no al cargar la página.
    afterNextRender(() => {
      console.log('Hidratación incremental: fichas (viewport)');
    });
  }
}
