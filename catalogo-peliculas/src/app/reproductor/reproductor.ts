import { afterNextRender, Component, inject, signal } from '@angular/core';
import { Catalogo } from '../servicios/catalogo';

@Component({
  selector: 'app-reproductor',
  templateUrl: './reproductor.html',
})
export class Reproductor {
  protected readonly catalogo = inject(Catalogo);

  // signal(): estado local del reproductor. Solo existe en este componente.
  protected readonly reproduciendo = signal(false);

  constructor() {
    // Este componente está dentro de @defer (hydrate on interaction).
    // El mensaje sale al pulsar Reproducir, no al abrir la página.
    afterNextRender(() => {
      console.log('Hidratación incremental: reproductor (interaction)');
    });
  }

  protected alternar(): void {
    this.reproduciendo.update((valor) => !valor);
  }
}
