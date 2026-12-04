import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `<section class="formulario panel"><p class="etiqueta">ACCESO DE DEMOSTRACIÓN</p><h1>Ingresar</h1><p>Escribe cualquier nombre para activar la sesión de prueba del área administrativa.</p><label>Nombre<input [(ngModel)]="nombre" placeholder="Tu nombre"></label><button class="boton" (click)="ingresar()" [disabled]="!nombre.trim()">Ingresar</button></section>`
})
export class LoginComponent {
  nombre = '';
  private readonly router = inject(Router);
  ingresar(): void { sessionStorage.setItem('senderos-sesion', 'activa'); this.router.navigate(['/admin']); }
}
