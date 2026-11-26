import { afterNextRender, Component, signal } from '@angular/core';

@Component({
  selector: 'app-info-angular',
  templateUrl: './info-angular.component.html',
  styleUrl: './info-angular.component.css',
})
export class InfoAngularComponent {
  // El servidor imprime false. Solo el navegador, al hidratar, lo pasa a true.
  protected readonly hidratado = signal(false);
  protected readonly clics = signal(0);

  constructor() {
    // afterNextRender no corre en el servidor.
    // Con @defer (hydrate on interaction) tampoco corre al abrir la página:
    // corre cuando el usuario interactúa y Angular hidrata este componente.
    afterNextRender(() => {
      this.hidratado.set(true);
      console.log('[hidratación] InfoAngularComponent ya está hidratado.');
    });
  }

  protected registrarClic(): void {
    this.clics.update((valor) => valor + 1);
  }
}
