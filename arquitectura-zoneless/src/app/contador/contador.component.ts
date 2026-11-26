import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-contador',
  templateUrl: './contador.component.html',
  styleUrl: './contador.component.css',
})
export class ContadorComponent {
  // signal() guarda el valor y avisa a Angular cuando cambia.
  // En una app zoneless esa aviso es lo que vuelve a pintar la vista.
  protected readonly contador = signal(0);

  // computed() no guarda un dato nuevo: recalcula el doble a partir del signal.
  protected readonly doble = computed(() => this.contador() * 2);

  constructor() {
    // effect() se ejecuta al crearse el componente y otra vez
    // cada vez que cambia un signal leído aquí dentro.
    effect(() => {
      console.log(`[zoneless] contador = ${this.contador()}, doble = ${this.doble()}`);
    });
  }

  protected aumentar(): void {
    this.contador.update((valor) => valor + 1);
  }

  protected disminuir(): void {
    this.contador.update((valor) => valor - 1);
  }

  protected reiniciar(): void {
    this.contador.set(0);
  }
}
