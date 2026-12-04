import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <p class="etiqueta">CLUB DE MONTAÑA</p>
      <h1>Explora nuevos caminos con Senderos</h1>
      <p>Encuentra rutas, conoce su dificultad y prepara tu próxima caminata con información clara.</p>
      <a class="boton" routerLink="/senderos">Explorar senderos</a>
    </section>
    <section class="bloque-intro">
      <h2>Camina con preparación</h2>
      <p>Consulta la distancia, la región y el nivel de dificultad antes de salir. Recuerda revisar el clima y llevar agua suficiente.</p>
    </section>`
})
export class InicioComponent {}
