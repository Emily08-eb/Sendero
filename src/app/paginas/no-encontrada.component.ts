import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({standalone: true, imports: [RouterLink], template: `<section class="panel centrado"><p class="etiqueta">ERROR 404</p><h1>Esta ruta no existe</h1><p>Puede que la dirección esté escrita incorrectamente.</p><a class="boton" routerLink="/">Volver al inicio</a></section>`})
export class NoEncontradaComponent {}
