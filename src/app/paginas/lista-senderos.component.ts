import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CatalogoService } from '../servicios/catalogo.service';
import { FavoritosService } from '../servicios/favoritos.service';
import { Dificultad } from '../modelos/sendero';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="encabezado-pagina">
      <p class="etiqueta">DESCUBRE</p>
      <h1>Senderos disponibles</h1>
      <p>Elige una ruta según tu experiencia y el tiempo que tengas.</p>
    </section>

    <label class="filtro">Filtrar por dificultad
      <select [value]="filtro" (change)="cambiarFiltro($any($event.target).value)">
        <option value="">Todas</option>
        <option value="baja">Baja</option>
        <option value="media">Media</option>
        <option value="alta">Alta</option>
      </select>
    </label>

    <div class="rejilla">
      @for (sendero of (senderos | async) ?? []; track sendero.id) {
        @if (!filtro || sendero.dificultad === filtro) {
          <article class="tarjeta">
            <div class="tarjeta-imagen">⛰</div>
            <div class="tarjeta-cuerpo">
              <span class="etiqueta">{{ sendero.region }}</span>
              <h2>{{ sendero.nombre }}</h2>
              <p>{{ sendero.descripcion }}</p>

              <div class="datos">
                <span>{{ sendero.distanciaKm }} km</span>
                <span>{{ sendero.dificultad }}</span>
                <span>{{ sendero.duracion }}</span>
              </div>

              <div class="acciones">
                <a class="boton boton-pequeno" [routerLink]="['/senderos', sendero.id]">Ver detalle</a>
                <button class="boton-secundario" (click)="favoritos.alternar(sendero.id)">
                  {{ favoritos.esFavorito(sendero.id) ? 'Quitar favorito' : 'Añadir favorito' }}
                </button>
              </div>
            </div>
          </article>
        }
      }
    </div>
  `
})
export class ListaSenderosComponent {
  private readonly catalogo = inject(CatalogoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly favoritos = inject(FavoritosService);
  readonly senderos = this.catalogo.obtenerTodos();

  filtro: Dificultad | '' = this.validarFiltro(
    this.route.snapshot.queryParamMap.get('dificultad')
  );

  private validarFiltro(valor: string | null): Dificultad | '' {
    return valor === 'baja' || valor === 'media' || valor === 'alta'
      ? valor
      : '';
  }

  cambiarFiltro(valor: string): void {
    this.filtro = this.validarFiltro(valor);

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        dificultad: this.filtro || null
      }
    });
  }
}