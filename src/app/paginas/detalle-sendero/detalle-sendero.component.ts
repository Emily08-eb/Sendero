import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Sendero } from '../../modelos/sendero';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  template: `
    @if (sendero) {
      <a routerLink="/senderos" class="volver">← Volver a senderos</a>
      <section class="encabezado-pagina"><p class="etiqueta">{{ sendero.region }}</p><h1>{{ sendero.nombre }}</h1><p>{{ sendero.distanciaKm }} km · Dificultad {{ sendero.dificultad }} · {{ sendero.duracion }}</p></section>
      <nav class="pestanas"><a [routerLink]="['resumen']">Resumen</a><a [routerLink]="['opiniones']">Opiniones</a><a [routerLink]="['planear']">Planear</a></nav>
      <router-outlet />
    } @else { <h1>Sendero no encontrado</h1><a routerLink="/senderos">Volver al listado</a> }
  `
})
export class DetalleSenderoComponent {
  private readonly route = inject(ActivatedRoute);
  readonly sendero = this.route.snapshot.data['sendero'] as Sendero | undefined;
}
