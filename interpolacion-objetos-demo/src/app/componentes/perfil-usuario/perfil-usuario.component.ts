import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe, JsonPipe, UpperCasePipe } from '@angular/common';
import { PerfilUsuario } from '../../models/perfil.model';

@Component({
  selector: 'app-perfil-usuario',
  standalone: true,
  imports: [CommonModule, JsonPipe, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './perfil-usuario.component.html',
  styleUrls: ['./perfil-usuario.component.css'],
})
export class PerfilUsuarioComponent {
  private cambios = inject(ChangeDetectorRef);

  usuario: PerfilUsuario = {
    id: 101,
    nombreCompleto: 'Ana María Martínez',
    correo: 'ana.martinez@email.com',
    telefono: null,
    fechaRegistro: new Date(2024, 2, 15),
    salarioEstimado: 3500.5,
    activo: true,
    ubicacion: {
      ciudad: 'Madrid',
      pais: 'España',
      direccionAnidada: {
        calle: 'Avenida Gran Vía',
        numero: 120,
      },
    },
    redesSociales: {
      github: 'github.com/anamartinez',
    },
  };

  usuarioAsincrono: PerfilUsuario | null = null;

  usuarioSignal = signal<PerfilUsuario>({
    id: 202,
    nombreCompleto: 'Carlos Eduardo Gómez',
    correo: 'carlos.gomez@email.com',
    telefono: '+34 600 123 456',
    fechaRegistro: new Date(2025, 0, 10),
    salarioEstimado: 4200.0,
    activo: true,
    ubicacion: {
      ciudad: 'Barcelona',
      pais: 'España',
    },
  });

  cargarDatosHTTP(): void {
    setTimeout(() => {
      this.usuarioAsincrono = {
        id: 303,
        nombreCompleto: 'Laura Restrepo',
        correo: 'laura.restrepo@email.com',
        telefono: '+57 311 987 6543',
        fechaRegistro: new Date(),
        salarioEstimado: 2800.0,
        activo: false,
        ubicacion: {
          ciudad: 'Bogotá',
          pais: 'Colombia',
        },
      };
      this.cambios.detectChanges();
    }, 2000);
  }
}
